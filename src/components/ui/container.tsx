import { cx } from "./cx";

/** 1280px content column with the design's 80px (desktop) / 20px (mobile) gutters. */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-20", className)}>{children}</div>;
}
