"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import { ArrowLabel, AuthCard, AuthFieldError, AuthFieldSuccess, AUTH_SUBMIT_CLASSNAME } from "@/components/auth/auth-card";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { requestPasswordReset } from "@/lib/auth/actions";

export default function CustomerForgotPasswordPage() {
  const [state, formAction] = useActionState(requestPasswordReset.bind(null, "customer"), undefined);

  return (
    <AuthCard
      icon={<Lock aria-hidden className="size-5" strokeWidth={1.75} />}
      eyebrow="04 / Account recovery"
      title="Forgot password?"
      // The design says "mobile number" / "one-time code"; the backend emails a reset link.
      subtitle="Enter your registered email. We'll send you a link to reset your password."
    >
      <form action={formAction} className="space-y-5" noValidate>
        <AuthFieldError message={state?.error} />
        <AuthFieldSuccess message={state?.success} />
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          label="Email"
          placeholder="you@example.com"
        />
        <SubmitButton className={AUTH_SUBMIT_CLASSNAME}><ArrowLabel>Send reset link</ArrowLabel></SubmitButton>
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
