// Loading placeholders shown while the station list streams in. They copy the
// real layout's boxes and heights so nothing jumps when the content arrives.
import { cx } from "@/components/ui/cx";

function Bone({ className }: { className?: string }) {
  return <div aria-hidden className={cx("animate-pulse rounded-lg bg-panel-2", className)} />;
}

/** Same shape as GamingBookingWidget: step row, then stations | date & time | summary. */
export function BookingSkeleton() {
  return (
    <div role="status" aria-busy="true" className="rounded-card border border-line bg-panel p-4 md:p-6">
      <span className="sr-only">Loading stations…</span>
      <div className="flex items-center gap-3">
        <Bone className="h-7 w-24 rounded-full" />
        <Bone className="h-4 w-28" />
        <Bone className="h-4 w-20" />
      </div>
      <hr className="my-5 border-line md:my-6" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,483fr)_minmax(0,437fr)_272px] lg:gap-5">
        <div className="space-y-4">
          <Bone className="h-4 w-40" />
          <Bone className="h-3.5 w-36" />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:gap-3">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="min-h-[128px] animate-pulse rounded-[14px] border border-line bg-panel-2" />
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <Bone className="h-4 w-40" />
          <div>
            <Bone className="mb-2 h-3 w-10" />
            <div className="flex gap-1.5 overflow-hidden">
              {Array.from({ length: 6 }, (_, i) => (
                <Bone key={i} className="h-11 w-[72px] shrink-0" />
              ))}
            </div>
          </div>
          <div>
            <Bone className="mb-2 h-3 w-16" />
            <Bone className="h-[54px] rounded-xl" />
          </div>
          <div>
            <Bone className="mb-2 h-3 w-20" />
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: 14 }, (_, i) => (
                <Bone key={i} className="h-[52px]" />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-card border border-line-strong bg-ink p-5 lg:self-start">
          <Bone className="h-3 w-20" />
          <Bone className="h-9 w-32" />
          <Bone className="h-3 w-44" />
          <hr className="border-line" />
          <Bone className="h-8 w-full" />
          <Bone className="h-[52px] w-full rounded-[11px]" />
          <Bone className="h-[52px] w-full rounded-[11px]" />
          <Bone className="h-[52px] w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}

/** Three pills where the hero spec chips go. */
export function HeroChipsSkeleton() {
  return (
    <div aria-hidden className="flex flex-wrap gap-2">
      <Bone className="h-[30px] w-28 rounded-full" />
      <Bone className="h-[30px] w-32 rounded-full" />
      <Bone className="h-[30px] w-28 rounded-full" />
    </div>
  );
}

/** One rate card. */
export function RateCardSkeleton() {
  return <div aria-hidden className="h-[160px] animate-pulse rounded-card border border-lime-edge/50 bg-lime-tint/60 md:max-w-[408px]" />;
}

/** A single line of text. */
export function TextLineSkeleton({ className }: { className?: string }) {
  return <Bone className={cx("mt-2 h-4 w-64 max-w-full", className)} />;
}

/** A setup tile (icon, title, line). */
export function SetupTileSkeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cx("h-[150px] animate-pulse rounded-card border border-line bg-panel", className)} />;
}
