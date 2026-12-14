"use client";

// Animated, presentational booking controls. No booking state lives here:
// value and onChange come straight from GamingBookingWidget.
import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cx } from "@/components/ui/cx";

const GAP_PX = 4; // gap-1 between the segment buttons

/** 1h–4h segmented control; the lime highlight glides to the chosen option. */
export function DurationSegment({
  options,
  value,
  onChange,
}: {
  options: number[];
  value: number;
  onChange: (d: number) => void;
}) {
  const pill = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const index = Math.max(0, options.indexOf(value));
  const placed = useRef(false);

  useLayoutEffect(() => {
    if (!pill.current) return;
    const to = { xPercent: index * 100, x: index * GAP_PX };
    if (!placed.current || reducedMotion) {
      gsap.set(pill.current, to);
      placed.current = true;
      return;
    }
    const t = gsap.to(pill.current, { ...to, duration: 0.45, ease: "power3.out" });
    return () => {
      t.kill();
    };
  }, [index, reducedMotion]);

  return (
    <div role="group" aria-label="Duration" className="relative flex gap-1 rounded-xl border border-line bg-ink p-1">
      {/* Button backgrounds sit under the pill so it stays visible while it glides. */}
      <span aria-hidden className="absolute inset-1 flex gap-1">
        {options.map((d) => (
          <span key={d} className="flex-1 rounded-lg bg-panel-2" />
        ))}
      </span>
      <span
        ref={pill}
        aria-hidden
        className="absolute top-1 bottom-1 left-1 rounded-lg bg-lime shadow-[0_0_24px_-6px_rgba(198,255,61,0.6)]"
        style={{
          width: `calc((100% - 8px - ${(options.length - 1) * GAP_PX}px) / ${options.length})`,
          // Server/first paint position, before GSAP takes over.
          transform: `translateX(calc(${index * 100}% + ${index * GAP_PX}px))`,
        }}
      />
      {options.map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => onChange(d)}
          aria-pressed={value === d}
          className={cx(
            "relative z-10 h-11 flex-1 rounded-lg font-mono text-xs transition-colors duration-300",
            value === d ? "text-ink" : "text-fg hover:bg-line/60",
          )}
        >
          {d}h
        </button>
      ))}
    </div>
  );
}
