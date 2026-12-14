import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cx } from "./cx";

type Variant = "primary" | "outline" | "saffron" | "saffron-outline" | "whatsapp" | "ghost";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-lime text-ink hover:shadow-[0_0_28px_-4px_rgba(198,255,61,0.65)] disabled:hover:shadow-none",
  outline: "border border-line-strong text-fg hover:border-lime hover:text-lime",
  saffron: "bg-saffron text-ink hover:shadow-[0_0_28px_-4px_rgba(255,138,31,0.6)]",
  "saffron-outline":
    "border border-saffron text-saffron hover:bg-saffron/10 hover:shadow-[0_0_24px_-6px_rgba(255,138,31,0.6)]",
  whatsapp: "bg-whatsapp text-whatsapp-ink hover:shadow-[0_0_28px_-4px_rgba(37,211,102,0.6)]",
  ghost: "text-fg hover:text-lime",
};

const SIZES: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-[52px] px-6 text-base",
};

export type ButtonStyleProps = {
  variant?: Variant;
  size?: Size;
  /** Show the ↗ arrow after the label. */
  arrow?: boolean;
  block?: boolean;
  className?: string;
};

export function buttonClasses({ variant = "primary", size = "md", block, className }: ButtonStyleProps) {
  return cx(
    "inline-flex items-center justify-center gap-2 rounded-full font-body font-bold whitespace-nowrap",
    "transition-[box-shadow,background-color,color,border-color] duration-200 active:scale-[0.98]",
    "disabled:opacity-60 disabled:cursor-not-allowed",
    VARIANTS[variant],
    SIZES[size],
    block && "w-full",
    className,
  );
}

function Content({ children, arrow }: { children: React.ReactNode; arrow?: boolean }) {
  return (
    <>
      {children}
      {arrow ? <ArrowUpRight aria-hidden className="size-4 shrink-0" strokeWidth={2.25} /> : null}
    </>
  );
}

type ButtonProps = ButtonStyleProps & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant, size, arrow, block, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, block, className })} {...rest}>
      <Content arrow={arrow}>{children}</Content>
    </button>
  );
}

type LinkButtonProps = ButtonStyleProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

/** Button-styled link. External links (http, tel, mailto) render a plain <a>. */
export function LinkButton({ variant, size, arrow, block, className, children, href, ...rest }: LinkButtonProps) {
  const classes = buttonClasses({ variant, size, block, className });
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        <Content arrow={arrow}>{children}</Content>
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      <Content arrow={arrow}>{children}</Content>
    </Link>
  );
}

/** Round 44px arrow button used at the corner of bento / service cards. */
export function ArrowCircle({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        "inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-ink/60 text-fg",
        "transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink",
        className,
      )}
    >
      <ArrowUpRight className="size-[18px]" strokeWidth={2} />
    </span>
  );
}
