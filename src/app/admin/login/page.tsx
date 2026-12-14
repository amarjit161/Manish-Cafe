"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { SITE_NAME } from "@/lib/site-data";
import { ArrowLabel, AuthCard, AuthFieldError, AUTH_SUBMIT_CLASSNAME } from "@/components/auth/auth-card";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Login failed");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      icon={<ShieldCheck aria-hidden className="size-5" strokeWidth={1.75} />}
      eyebrow="Staff / Administrator access"
      title="Admin Login"
      subtitle={`${SITE_NAME} · Administrator Portal Access`}
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          id="admin-email"
          required
          type="email"
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@manishcafe.in"
        />
        <PasswordInput
          id="admin-password"
          required
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />

        <AuthFieldError message={error ?? undefined} />

        <button type="submit" disabled={submitting} className={AUTH_SUBMIT_CLASSNAME}>
          {submitting ? "Signing in…" : <ArrowLabel>Sign Into Dashboard</ArrowLabel>}
        </button>
      </form>
    </AuthCard>
  );
}
