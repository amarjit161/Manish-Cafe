"use client";

// Small, reusable GSAP motion wrappers (ScrollTrigger + SplitText, both free
// in gsap 3.13+). Every one of them does nothing under prefers-reduced-motion
// and only animates transform/opacity, so layout never jumps.
import { useLayoutEffect, useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { introAllowed } from "@/components/gsap/intro";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText);
}

/**
 * Splits the heading inside into words and lets each word rise out of a mask.
 * `immediate` plays on load (hero); otherwise it plays when scrolled into view.
 */
export function SplitHeading({
  children,
  immediate = false,
  className,
}: {
  children: React.ReactNode;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const target = ref.current?.firstElementChild as HTMLElement | null;
    if (reducedMotion || !target) return;
    if (immediate && !introAllowed()) return;
    // Words-only split needs no font measurement, so it runs right away
    // without hiding the heading first.
    const split = SplitText.create(target, { type: "words", mask: "words" });
    const tween = gsap.from(split.words, {
        yPercent: 110,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.07,
        delay: immediate ? 0.15 : 0,
        scrollTrigger: immediate ? undefined : { trigger: target, start: "top 90%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, [reducedMotion, immediate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Fades/lifts its direct children in, one after another, when scrolled into view. */
export function StaggerIn({
  children,
  className,
  stagger = 0.06,
  y = 18,
  duration = 0.6,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  duration?: number;
  as?: "div" | "ul" | "ol";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !ref.current) return;
    const ctx = gsap.context(() => {
      // opacity (not autoAlpha) so items stay in the accessibility tree before they reveal
      gsap.from(ref.current!.children, {
        opacity: 0,
        y,
        duration,
        stagger,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion, stagger, y, duration]);

  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {children}
    </Tag>
  );
}

/** A short springy "pop" each time `active` turns true (selected tile, slot, chip). */
export function Pop({
  active,
  children,
  className,
}: {
  active: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reducedMotion || !active || !ref.current) return;
    const t = gsap.fromTo(
      ref.current,
      { scale: 0.94 },
      { scale: 1, duration: 0.5, ease: "back.out(3)", clearProps: "transform" },
    );
    return () => {
      t.kill();
    };
  }, [active, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Slides new text in whenever `value` changes (summary station name, time range). */
export function SwapText({
  value,
  className,
  as: Tag = "span",
}: {
  value: string;
  className?: string;
  as?: "span" | "p";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reducedMotion || !ref.current) return;
    const t = gsap.fromTo(
      ref.current,
      { y: 10, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out", clearProps: "transform" },
    );
    return () => {
      t.kill();
    };
  }, [value, reducedMotion]);

  return (
    <Tag ref={ref as React.Ref<never>} className={className} suppressHydrationWarning>
      {value}
    </Tag>
  );
}

/** Counts from the previous number to the new one (the total price). */
export function AnimatedNumber({ value, prefix = "", className }: { value: number; prefix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const shown = useRef({ n: value });
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const write = () => {
      el.textContent = `${prefix}${Math.round(shown.current.n)}`;
    };
    if (reducedMotion) {
      shown.current.n = value;
      write();
      return;
    }
    const t = gsap.to(shown.current, { n: value, duration: 0.6, ease: "power2.out", onUpdate: write });
    return () => {
      t.kill();
    };
  }, [value, prefix, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
    </span>
  );
}

/** Hero media card: scales in on load, then drifts up slightly as you scroll past. */
export function ParallaxCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !ref.current) return;
    const el = ref.current;
    const ctx = gsap.context(() => {
      if (introAllowed()) {
        // Transform only, never opacity: this card holds the LCP image, and
        // fading it would delay the moment the browser counts it as painted.
        gsap.from(el, { scale: 0.95, y: 20, duration: 1.1, ease: "power3.out" });
      }
    }, ref);
    // Scroll-linked drift on tablets/desktops only; phones get a lighter page.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      gsap.to(el, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top+=120", end: "bottom top", scrub: 0.6 },
      });
    });
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
