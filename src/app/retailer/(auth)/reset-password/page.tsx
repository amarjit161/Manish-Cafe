"use client";

import { useActionState } from "react";
import { KeyRound } from "lucide-react";
import {
  ArrowLabel,
  AuthCard,
  AuthFieldError,
  AuthFieldSuccess,
  AUTH_SUBMIT_CLASSNAME,
} from "@/components/auth/auth-card";
import { SubmitButton } from "@/components/auth/submit-button";
import { PasswordInput } from "@/components/ui/password-input";
import { updatePassword } from "@/lib/auth/actions";

export default function RetailerResetPasswordPage() {
  const [state, formAction] = useActionState(updatePassword, undefined);

  return (
    <AuthCard
      icon={<KeyRound aria-hidden className="size-5" strokeWidth={1.75} />}
      eyebrow="Retailer / Account recovery"
      title="Set a new password"
      subtitle="Choose a new password for your account."
    >
      <form action={formAction} className="space-y-5" noValidate>
        <AuthFieldError message={state?.error} />
        <AuthFieldSuccess message={state?.success} />
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          minLength={8}
          required
          label="New password"
          helper="At least 8 characters."
        />
        <SubmitButton className={AUTH_SUBMIT_CLASSNAME}>
          <ArrowLabel>Update password</ArrowLabel>
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
