import { cx } from "./cx";

/**
 * Lime marquee band. Pure CSS animation (animate-ticker); paused under
 * prefers-reduced-motion via globals.css.
 */
export function Ticker({ items, className }: { items: readonly string[]; className?: string }) {
  const run = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-4 md:px-5">{item}</span>
          <span className="text-[0.8em]">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={cx("relative z-10 overflow-x-clip py-4 md:py-6", className)}>
      <div className="-mx-[5%] rotate-2 bg-lime text-ink">
        <div className="flex h-10 md:h-[66px] w-max animate-ticker items-center font-display text-base md:text-[23px] font-bold uppercase tracking-[-0.03em]">
          {run(false)}
          {run(true)}
        </div>
      </div>
    </div>
  );
}
