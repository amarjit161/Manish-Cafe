"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ArrowLabel, AuthCard, AUTH_LINK_CLASSNAME, AUTH_SUBMIT_CLASSNAME } from "@/components/auth/auth-card";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { signInCustomer } from "@/lib/auth/actions";

export default function CustomerLoginPage() {
  const [state, formAction] = useActionState(signInCustomer, undefined);

  return (
    <AuthCard
      layout="split"
      panel={{
        headline: (
          <>
            Welcome back,
            <br /> player.
          </>
        ),
        sub: "Your neighbourhood spot to play, print and upskill.",
      }}
      eyebrow="01 / Account access"
      title="Login"
      subtitle="Sign in to manage your bookings and requests."
      footer={
        <>
          New here?{" "}
          <Link href="/customer/signup" className={AUTH_LINK_CLASSNAME}>
            Create account
          </Link>
        </>
      }
    >
      <form action={formAction} className="space-y-5" noValidate>
        {/* The design shows "Mobile Number (+91)"; the backend signs in by email, so the email field stays. */}
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          label="Email"
          placeholder="you@example.com"
        />
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          label="Password"
          placeholder="Enter your password"
          error={state?.error}
        />
        <div className="flex items-center justify-end gap-4">
          {/* TODO: connect backend: "Login with OTP instead" link is hidden until OTP sign-in exists. */}
          <Link href="/customer/forgot-password" className="inline-flex min-h-11 items-center text-[15px] font-bold text-fg hover:text-lime">
            Forgot password?
          </Link>
        </div>
        <SubmitButton className={AUTH_SUBMIT_CLASSNAME}><ArrowLabel>Login</ArrowLabel></SubmitButton>
      </form>
    </AuthCard>
  );
}
