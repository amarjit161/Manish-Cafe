"use client";

import { useState } from "react";
import { COURSES } from "@/lib/site-data";

export function CourseEnquiryForm({ preselected }: { preselected?: string }) {
  const [courseName, setCourseName] = useState(preselected ?? COURSES[0].name);
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentName, phone, courseName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({ ok: false, message: data.error ?? "Something went wrong" });
      } else {
        setResult({
          ok: true,
          message: "Enquiry received! Our team will call you with batch timings and fee details.",
        });
        setStudentName("");
        setPhone("");
      }
    } catch {
      setResult({ ok: false, message: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      id="course-form"
      onSubmit={handleSubmit}
      className="scroll-mt-28 bg-panel rounded-[20px] border border-line p-5 md:p-7 space-y-5 max-w-xl mx-auto"
    >
      <h3 className="font-display text-2xl md:text-[28px] font-bold tracking-[-0.04em] text-fg">Enquire About a Course</h3>

      <div>
        <label className="block font-mono text-xs uppercase text-fg-2 mb-2">Course</label>
        <select
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          className="w-full h-[52px] px-4 rounded-[11px] border border-line bg-panel-2 text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-line-strong focus:border-lime"
        >
          {COURSES.map((course) => (
            <option key={course.id} value={course.name}>
              {course.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-mono text-xs uppercase text-fg-2 mb-2">Your Name</label>
        <input
          required
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Full name"
          className="w-full h-[52px] px-4 rounded-[11px] border border-line bg-panel-2 text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-line-strong focus:border-lime"
        />
      </div>

      <div>
        <label className="block font-mono text-xs uppercase text-fg-2 mb-2">Phone Number</label>
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
          className="w-full h-[52px] px-4 rounded-[11px] border border-line bg-panel-2 text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-line-strong focus:border-lime"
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
        className="w-full h-[52px] inline-flex items-center justify-center rounded-full bg-lime text-ink font-bold text-base hover:shadow-[0_0_28px_-4px_rgba(198,255,61,0.65)] active:scale-[0.98] transition-[box-shadow,transform] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
      >
        {submitting ? "Submitting…" : "Send Enquiry"}
      </button>
    </form>
  );
}
