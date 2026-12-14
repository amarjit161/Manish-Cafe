import { cx } from "./cx";

type Tone = "panel" | "panel-2" | "seva" | "lime";

const TONES: Record<Tone, string> = {
  panel: "bg-panel border-line",
  "panel-2": "bg-panel-2 border-line",
  seva: "bg-seva-card border-seva-card-line",
  lime: "bg-lime-panel border-lime",
};

export function cardClasses({ tone = "panel", glow, className }: { tone?: Tone; glow?: boolean; className?: string }) {
  return cx(
    "rounded-card border",
    TONES[tone],
    glow &&
      "transition-[box-shadow,border-color] duration-300 hover:border-lime/60 hover:shadow-[0_0_40px_-12px_rgba(198,255,61,0.45)]",
    className,
  );
}

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: Tone;
  /** Lime glow on hover. */
  glow?: boolean;
  as?: "div" | "section" | "article" | "aside";
};

export function Card({ tone, glow, className, as: Tag = "div", ...rest }: CardProps) {
  return <Tag className={cardClasses({ tone, glow, className })} {...rest} />;
}
