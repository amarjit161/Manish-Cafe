"use client";

import { useActionState } from "react";
import { Building2 } from "lucide-react";
import { ArrowLabel, AuthCard, AuthFieldError, AUTH_SUBMIT_CLASSNAME } from "@/components/auth/auth-card";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { signInAdmin } from "@/lib/auth/actions";

export default function AdminSaasLoginPage() {
  const [state, formAction] = useActionState(signInAdmin, undefined);

  return (
    <AuthCard
      icon={<Building2 aria-hidden className="size-5" strokeWidth={1.75} />}
      eyebrow="Staff / Business console"
      title="Business Console Login"
      subtitle="Manish Cafe & Cyber Zone"
    >
      <form action={formAction} className="space-y-5" noValidate>
        <AuthFieldError message={state?.error} />
        <Input id="email" name="email" type="email" autoComplete="email" required label="Email" placeholder="you@example.com" />
        <PasswordInput id="password" name="password" autoComplete="current-password" required label="Password" />
        <SubmitButton className={AUTH_SUBMIT_CLASSNAME}>
          <ArrowLabel>Log in</ArrowLabel>
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
