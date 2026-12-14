"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Store } from "lucide-react";
import { ArrowLabel, AuthCard, AuthFieldError, AUTH_SUBMIT_CLASSNAME } from "@/components/auth/auth-card";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { signInRetailer } from "@/lib/auth/actions";

export default function RetailerLoginPage() {
  const [state, formAction] = useActionState(signInRetailer, undefined);

  return (
    <AuthCard
      icon={<Store aria-hidden className="size-5" strokeWidth={1.75} />}
      eyebrow="Retailer access"
      title="Retailer Login"
      subtitle="Manish Cafe & Cyber Zone"
    >
      <form action={formAction} className="space-y-5" noValidate>
        <AuthFieldError message={state?.error} />
        <Input id="email" name="email" type="email" autoComplete="email" required label="Email" placeholder="you@example.com" />
        <PasswordInput id="password" name="password" autoComplete="current-password" required label="Password" />
        <div className="flex justify-end">
          <Link
            href="/retailer/forgot-password"
            className="inline-flex min-h-11 items-center text-[15px] font-bold text-fg hover:text-lime"
          >
            Forgot password?
          </Link>
        </div>
        <SubmitButton className={AUTH_SUBMIT_CLASSNAME}>
          <ArrowLabel>Log in</ArrowLabel>
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
