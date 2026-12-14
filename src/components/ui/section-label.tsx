import { cx } from "./cx";

const TONES = {
  lime: "text-lime",
  saffron: "text-saffron",
  muted: "text-muted",
  cyan: "text-cyan",
} as const;

/** Mono uppercase eyebrow, e.g. "01 / THE NEIGHBOURHOOD HUB". */
export function SectionLabel({
  index,
  children,
  tone = "lime",
  className,
}: {
  index?: string;
  children: React.ReactNode;
  tone?: keyof typeof TONES;
  className?: string;
}) {
  return (
    <p className={cx("font-mono text-xs uppercase tracking-[0.04em]", TONES[tone], className)}>
      {index ? <>{index} / </> : null}
      {children}
    </p>
  );
}

/** Display heading in Unbounded with the design's tight tracking. */
export function DisplayHeading({
  as: Tag = "h2",
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={cx("font-display font-bold tracking-[-0.04em] text-fg text-balance", className)}>{children}</Tag>
  );
}
