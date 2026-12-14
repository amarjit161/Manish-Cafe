"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  ArrowLabel,
  AuthCard,
  AuthFieldError,
  AuthFieldSuccess,
  AUTH_LINK_CLASSNAME,
  AUTH_SUBMIT_CLASSNAME,
} from "@/components/auth/auth-card";
import { SubmitButton } from "@/components/auth/submit-button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { signUpCustomer } from "@/lib/auth/actions";

export default function CustomerSignupPage() {
  const [state, formAction] = useActionState(signUpCustomer, undefined);

  return (
    <AuthCard
      layout="split"
      panel={{
        headline: (
          <>
            Make it your
            <br /> zone.
          </>
        ),
        sub: "One account for Gaming, Seva and Courses.",
      }}
      eyebrow="02 / New account"
      title="Sign up"
      subtitle="Create one account for all your visits."
      footer={
        <>
          Already registered?{" "}
          <Link href="/customer/login" className={AUTH_LINK_CLASSNAME}>
            Login
          </Link>
        </>
      }
    >
      <form action={formAction} className="space-y-4" noValidate>
        <AuthFieldError message={state?.error} />
        <AuthFieldSuccess message={state?.success} />
        <Input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          label="Full Name"
          placeholder="Enter your full name"
        />
        <Input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          label="Mobile Number"
          placeholder="XXXXX XXXXX"
          prefix="+91"
        />
        {/* The design marks email "(optional)", but the backend requires it. */}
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
          autoComplete="new-password"
          minLength={8}
          required
          label="Password"
          placeholder="Create a password"
          helper="At least 8 characters."
        />
        {/* TODO: connect backend: the design's "I'm here for: Gaming / Seva / Courses" chips are left out because signup doesn't save them. */}
        <div className="pt-1">
          <SubmitButton className={AUTH_SUBMIT_CLASSNAME}><ArrowLabel>Create Account</ArrowLabel></SubmitButton>
        </div>
      </form>
    </AuthCard>
  );
}
