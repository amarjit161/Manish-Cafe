import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CircleAlert, CircleCheck } from "lucide-react";
import { BrandMark } from "@/components/ui/brand";
import { FIELD_CLASSES } from "@/components/ui/input";
import { buttonClasses } from "@/components/ui/button";
import { cx } from "@/components/ui/cx";

/** Dark field styling for any raw <input> still using this constant. */
export const AUTH_INPUT_CLASSNAME = cx(FIELD_CLASSES, "h-[52px] px-4 border-line hover:border-line-strong");

/** Full-width lime submit button classes for <SubmitButton className=...>. */
export const AUTH_SUBMIT_CLASSNAME = buttonClasses({ variant: "primary", size: "lg", block: true });

type Panel = {
  /** Big headline on the image panel, e.g. "Welcome back, player." */
  headline: React.ReactNode;
  sub?: string;
};

function AuthHeader() {
  return (
    <header className="flex items-center justify-between px-5 pt-5 md:px-10 md:pt-10 xl:px-20">
      <BrandMark subTone="muted" />
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-2 text-base font-bold text-fg hover:text-lime transition-colors md:text-sm"
      >
        <ArrowLeft aria-hidden className="size-4" strokeWidth={2} />
        <span className="md:hidden">Home</span>
        <span className="hidden md:inline">Back to home</span>
      </Link>
    </header>
  );
}

function ImagePanel({ headline, sub }: Panel) {
  return (
    <div className="relative h-[213px] overflow-hidden rounded-card border border-line md:h-[300px] lg:h-[698px]">
      <Image
        src="/hero-controller.webp"
        alt=""
        fill
        priority
        sizes="(max-width: 1023px) 100vw, 650px"
        className="object-cover object-[60%_30%] lg:object-[70%_20%]"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/10" aria-hidden />
      <span className="absolute left-4 top-4 rounded-full border border-line-strong bg-ink/70 px-3 py-1.5 font-mono text-xs uppercase text-fg-2 backdrop-blur">
        Manish Cafe · Cyber Zone
      </span>
      <div className="absolute inset-x-4 bottom-4 lg:inset-x-7 lg:bottom-7">
        <p className="font-display text-[30px] font-bold leading-[1.05] tracking-[-0.05em] text-fg lg:text-[52px]">
          {headline}
        </p>
        {sub ? <p className="mt-3 hidden text-base text-fg lg:block">{sub}</p> : null}
        <p className="mt-4 hidden font-mono text-xs uppercase text-lime lg:block">◆&nbsp;&nbsp;The neighbourhood hub</p>
      </div>
    </div>
  );
}

function OrbitRings() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 560"
      className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[1000px] max-w-none -translate-x-1/2 -translate-y-1/2"
      fill="none"
    >
      <ellipse cx="500" cy="280" rx="490" ry="270" stroke="#c6ff3d" strokeOpacity="0.13" />
      <ellipse cx="500" cy="300" rx="400" ry="210" stroke="#c6ff3d" strokeOpacity="0.11" transform="rotate(-6 500 300)" />
      <ellipse cx="520" cy="300" rx="330" ry="160" stroke="#c6ff3d" strokeOpacity="0.09" transform="rotate(8 520 300)" />
    </svg>
  );
}

/**
 * Shared shell for every auth screen (customer, retailer, admin).
 * - layout "split": image panel + form card (Login / Sign up)
 * - layout "centered": single card over orbit rings (OTP, forgot/reset, staff logins)
 * `accentClassName` is kept for API compatibility and no longer used.
 */
export function AuthCard({
  title,
  subtitle,
  eyebrow,
  icon,
  layout = "centered",
  panel,
  children,
  footer,
}: {
  title: string;
  subtitle?: React.ReactNode;
  accentClassName?: string;
  eyebrow?: string;
  icon?: React.ReactNode;
  layout?: "split" | "centered";
  panel?: Panel;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const card = (
    <div className="rounded-card border border-line bg-panel p-5 md:p-[34px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      {icon ? (
        <span className="mb-7 flex size-12 items-center justify-center rounded-xl border border-lime-edge bg-lime-tint text-lime">
          {icon}
        </span>
      ) : null}
      {eyebrow ? <p className="font-mono text-xs uppercase text-fg-2">{eyebrow}</p> : null}
      <h1 className="mt-1.5 font-display text-[30px] font-bold leading-tight tracking-[-0.05em] text-fg md:text-[32px]">
        {title}
      </h1>
      {subtitle ? <p className="mt-2 text-fg-2">{subtitle}</p> : null}
      <div className="mt-6">{children}</div>
      {footer ? <div className="mt-6 text-center text-fg-2">{footer}</div> : null}
    </div>
  );

  return (
    <div className="theme-dark flex min-h-screen flex-col">
      <AuthHeader />
      {layout === "split" ? (
        <main className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-5 px-5 py-6 md:px-10 lg:grid-cols-[minmax(0,650px)_minmax(0,512px)] lg:gap-[70px] lg:py-8 xl:px-20">
          {panel ? <ImagePanel {...panel} /> : null}
          {card}
        </main>
      ) : (
        <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-10 md:py-16">
          <OrbitRings />
          <div className="w-full max-w-[540px]">{card}</div>
          <p className="absolute top-[68%] left-10 hidden items-center gap-2 font-mono text-xs uppercase text-muted lg:flex xl:left-20">
            <span className="size-1.5 rounded-full bg-muted" aria-hidden /> Manish Cafe / Access
          </p>
        </main>
      )}
    </div>
  );
}

export function AuthFieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="mb-5 flex items-start gap-2 rounded-field border border-danger/60 bg-danger/10 px-4 py-3 text-sm text-danger-text"
    >
      <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
      {message}
    </p>
  );
}

export function AuthFieldSuccess({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      role="status"
      className="mb-5 flex items-start gap-2 rounded-field border border-lime-edge bg-lime-tint px-4 py-3 text-sm text-lime"
    >
      <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
      {message}
    </p>
  );
}

/** Lime text link used in auth footers ("Create account", "Login"). */
export const AUTH_LINK_CLASSNAME = "font-bold text-lime hover:underline underline-offset-4";

/** Submit label with the design's ↗ arrow. */
export function ArrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.25} />
    </>
  );
}
