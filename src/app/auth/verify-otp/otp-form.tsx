"use client";

// TODO: connect backend: there is no OTP sign-in or phone verification yet
// (signup confirms by email link). This screen is UI only. Nothing links
// here, it verifies nothing, and "Resend" sends nothing.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Smartphone } from "lucide-react";
import { ArrowLabel, AuthCard, AUTH_SUBMIT_CLASSNAME } from "@/components/auth/auth-card";
import { FieldError } from "@/components/ui/input";
import { cx } from "@/components/ui/cx";

const LENGTH = 6;
const RESEND_SECONDS = 30;
const PHONE_PLACEHOLDER = "+91 XXXXX XXXXX"; // PLACEHOLDER until a real number is passed in

export function OtpForm() {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  function setAt(index: number, value: string) {
    setDigits((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
    setError(null);
    setNotice(null);
  }

  function handleChange(index: number, raw: string) {
    const clean = raw.replace(/\D/g, "");
    if (clean.length > 1) {
      // Pasted or autofilled several digits.
      const next = [...digits];
      clean.slice(0, LENGTH - index).split("").forEach((d, i) => (next[index + i] = d));
      setDigits(next);
      setError(null);
      inputs.current[Math.min(index + clean.length, LENGTH - 1)]?.focus();
      return;
    }
    setAt(index, clean);
    if (clean && index < LENGTH - 1) inputs.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
      setAt(index - 1, "");
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (digits.some((d) => !d)) {
      setError("Enter all 6 digits of the code.");
      return;
    }
    // TODO: connect backend: verify the code here.
    setNotice("OTP verification isn't available yet. Please log in with your email and password.");
  }

  const firstEmpty = digits.findIndex((d) => !d);

  return (
    <AuthCard
      icon={<Smartphone aria-hidden className="size-5" strokeWidth={1.75} />}
      eyebrow="03 / Mobile verification"
      title="Verify OTP"
      subtitle={
        <>
          Enter the 6-digit code sent to <span className="whitespace-nowrap">{PHONE_PLACEHOLDER}</span>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <fieldset>
          <legend className="sr-only">One-time code</legend>
          <div className="grid grid-cols-6 gap-2 md:gap-2.5">
            {digits.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputs.current[i] = el;
                }}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onFocus={(e) => e.target.select()}
                inputMode="numeric"
                autoComplete={i === 0 ? "one-time-code" : "off"}
                maxLength={LENGTH}
                aria-label={`Digit ${i + 1}`}
                aria-invalid={error ? true : undefined}
                className={cx(
                  "h-14 md:h-16 w-full rounded-field border bg-panel-2 text-center font-body text-2xl text-fg outline-none transition-[border-color,box-shadow]",
                  "focus:border-lime focus:shadow-[0_0_0_3px_rgba(198,255,61,0.12)]",
                  error && !digit ? "border-danger bg-danger/[0.06]" : "border-line",
                  !error && i === firstEmpty && "border-lime-edge",
                )}
              />
            ))}
          </div>
        </fieldset>
        <FieldError message={error ?? undefined} />
        {notice ? (
          <p role="status" className="rounded-field border border-line-strong bg-panel-2 px-4 py-3 text-sm text-fg-2">
            {notice}
          </p>
        ) : null}

        <p className="text-[15px] text-fg-2">
          {secondsLeft > 0 ? (
            <>
              Resend in <span className="font-mono text-fg">00:{String(secondsLeft).padStart(2, "0")}</span>
            </>
          ) : (
            <button
              type="button"
              // TODO: connect backend: resend the code.
              onClick={() => setSecondsLeft(RESEND_SECONDS)}
              className="min-h-11 font-bold text-lime hover:underline underline-offset-4"
            >
              Resend code
            </button>
          )}
        </p>

        <button type="submit" className={AUTH_SUBMIT_CLASSNAME}>
          <ArrowLabel>Verify</ArrowLabel>
        </button>
      </form>
      <Link
        href="/customer/login"
        className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-fg hover:text-lime"
      >
        <ArrowLeft aria-hidden className="size-4" /> Back to login
      </Link>
    </AuthCard>
  );
}
