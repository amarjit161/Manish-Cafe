"use client";

import { useState } from "react";
import { SEVA_SERVICES } from "@/lib/site-data";

export function SevaRequestForm({ preselected }: { preselected?: string }) {
  const [serviceType, setServiceType] = useState(preselected ?? SEVA_SERVICES[0].name);
  const [applicantName, setApplicantName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch("/api/seva", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicantName, phone, serviceType, notes }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({ ok: false, message: data.error ?? "Something went wrong" });
      } else {
        setResult({
          ok: true,
          message: "Request received! Our staff will contact you shortly to proceed.",
        });
        setApplicantName("");
        setPhone("");
        setNotes("");
      }
    } catch {
      setResult({ ok: false, message: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      id="seva-form"
      onSubmit={handleSubmit}
      className="scroll-mt-28 bg-seva-card rounded-[20px] border border-seva-card-line p-5 md:p-7 space-y-5 max-w-xl mx-auto"
    >
      <h3 className="font-display text-2xl md:text-[28px] font-bold tracking-[-0.04em] text-fg">Request a Service</h3>

      <div>
        <label className="block font-mono text-xs uppercase text-seva-text mb-2">Service Needed</label>
        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
          className="w-full h-[52px] px-4 rounded-[11px] border border-seva-tile-line bg-seva-tile text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-saffron/50 focus:border-saffron"
        >
          {SEVA_SERVICES.map((service) => (
            <option key={service.id} value={service.name}>
              {service.name}
            </option>
          ))}
          <option value="Other">Other / Not Listed</option>
        </select>
      </div>

      <div>
        <label className="block font-mono text-xs uppercase text-seva-text mb-2">Your Name</label>
        <input
          required
          value={applicantName}
          onChange={(e) => setApplicantName(e.target.value)}
          placeholder="Full name"
          className="w-full h-[52px] px-4 rounded-[11px] border border-seva-tile-line bg-seva-tile text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-saffron/50 focus:border-saffron"
        />
      </div>

      <div>
        <label className="block font-mono text-xs uppercase text-seva-text mb-2">Phone Number</label>
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
          className="w-full h-[52px] px-4 rounded-[11px] border border-seva-tile-line bg-seva-tile text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-saffron/50 focus:border-saffron"
        />
      </div>

      <div>
        <label className="block font-mono text-xs uppercase text-seva-text mb-2">Notes (optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any details that will help our staff prepare"
          rows={3}
          className="w-full px-4 rounded-[11px] border border-seva-tile-line bg-seva-tile text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-saffron/50 focus:border-saffron py-3 resize-none"
        />
      </div>

      {result && (
        <div
          className={`rounded-[11px] px-4 py-3 text-sm font-medium ${
            result.ok
              ? "border border-lime-edge bg-lime-tint text-lime"
              : "border border-danger/60 bg-danger/10 text-danger-text"
          }`}
        >
          {result.message}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-[52px] inline-flex items-center justify-center rounded-full bg-saffron text-ink font-bold text-base hover:shadow-[0_0_28px_-4px_rgba(255,138,31,0.6)] active:scale-[0.98] transition-[box-shadow,transform] disabled:opacity-50"
      >
        {submitting ? "Submitting…" : "Submit Request"}
      </button>
    </form>
  );
}
