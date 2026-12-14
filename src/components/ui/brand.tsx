import Link from "next/link";
import { cx } from "./cx";

/** Lime ✦ tile + "MANISH CAFE / CYBER ZONE" lockup. */
export function BrandMark({
  className,
  compact,
  subTone = "lime",
}: {
  className?: string;
  compact?: boolean;
  subTone?: "lime" | "muted";
}) {
  return (
    <Link href="/" className={cx("flex items-center gap-3", className)} aria-label="Manish Cafe & Cyber Zone — home">
      <span
        aria-hidden
        className={cx(
          "flex shrink-0 items-center justify-center rounded-[10px] bg-lime text-ink",
          compact ? "size-8 text-base" : "size-[38px] text-lg",
        )}
      >
        ✦
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cx(
            "font-display font-bold tracking-[-0.04em] text-fg",
            compact ? "text-sm" : "text-[15px] md:text-base",
          )}
        >
          MANISH CAFE
        </span>
        <span className={cx("mt-1 font-mono text-xs", subTone === "lime" ? "text-lime" : "text-fg-2")}>CYBER ZONE</span>
      </span>
    </Link>
  );
}
