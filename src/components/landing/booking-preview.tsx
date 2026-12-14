"use client";

// TODO: connect backend — this is a visual preview of the seat picker only.
// It does not read stations or availability and books nothing; "Confirm
// Booking" goes to /gaming, where the real GamingBookingWidget lives.

import { useState } from "react";
import { Gamepad2, Monitor } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/components/ui/cx";

const DATES = ["Today", "Tomorrow", "Sat", "Sun"];
const SEATS = [
  { id: "PC-01", kind: "pc", booked: false },
  { id: "PC-02", kind: "pc", booked: true },
  { id: "PC-03", kind: "pc", booked: false },
  { id: "PC-04", kind: "pc", booked: false },
  { id: "PC-05", kind: "pc", booked: true },
  { id: "PC-06", kind: "pc", booked: false },
  { id: "PC-07", kind: "pc", booked: false },
  { id: "PC-08", kind: "pc", booked: true },
  { id: "PS5-A", kind: "ps5", booked: false },
  { id: "PS5-B", kind: "ps5", booked: true },
] as const;
const TIMES = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00"];

function addTwoHours(time: string) {
  const h = Number(time.slice(0, 2)) + 2;
  return `${String(h).padStart(2, "0")}:00`;
}

function StepLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase text-fg-2">
      <span className="text-muted">{n}</span>&nbsp;&nbsp;{children}
    </p>
  );
}

function chip(active: boolean) {
  return cx(
    "h-11 md:h-[34px] rounded-lg border px-4 font-mono text-[13px] transition-colors",
    active ? "border-lime bg-lime text-ink" : "border-line bg-panel-2 text-fg hover:border-line-strong",
  );
}

export function BookingPreview() {
  const [date, setDate] = useState(DATES[0]);
  const [seat, setSeat] = useState("PC-04");
  const [time, setTime] = useState("12:00");
  const seatInfo = SEATS.find((s) => s.id === seat)!;

  return (
    <div className="overflow-hidden rounded-card border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line px-5 md:px-7 py-4">
        <p className="flex items-center gap-3 font-mono text-[13px] uppercase text-fg">
          <span className="size-1.5 rounded-full bg-lime" aria-hidden /> Gaming floor
        </p>
        <span className="rounded-full border border-line-strong px-4 py-1.5 font-mono text-xs uppercase text-muted">
          Booking preview
        </span>
      </div>

      <div className="grid gap-6 p-4 md:p-7 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <div className="space-y-3">
            <StepLabel n="01">Select date</StepLabel>
            <div className="flex flex-wrap gap-2">
              {DATES.map((d) => (
                <button key={d} type="button" onClick={() => setDate(d)} aria-pressed={d === date} className={chip(d === date)}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <StepLabel n="02">Pick a seat</StepLabel>
            <div className="grid grid-cols-5 gap-2 sm:flex sm:flex-wrap">
              {SEATS.map((s) => {
                const selected = s.id === seat;
                const Icon = s.kind === "ps5" ? Gamepad2 : Monitor;
                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={s.booked}
                    onClick={() => setSeat(s.id)}
                    aria-pressed={selected}
                    aria-label={`${s.id}${s.booked ? " (booked)" : ""}`}
                    className={cx(
                      "flex h-[60px] sm:h-[63px] sm:w-[74px] flex-col items-center justify-center gap-1.5 rounded-lg border font-mono text-xs transition-colors",
                      selected && "border-lime bg-lime text-ink",
                      !selected && !s.booked && "border-lime-edge bg-lime-tint text-lime hover:border-lime",
                      s.booked && "cursor-not-allowed border-line bg-panel-2 text-muted",
                    )}
                  >
                    <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                    {s.id}
                  </button>
                );
              })}
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-fg-2">
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-lime" />Available</li>
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-muted" />Booked</li>
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-lime ring-2 ring-lime/30" />Selected</li>
            </ul>
          </div>

          <div className="space-y-3">
            <StepLabel n="03">Choose a start time</StepLabel>
            <div className="grid grid-cols-5 gap-2 sm:flex sm:flex-wrap">
              {TIMES.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTime(t)}
                  aria-pressed={t === time}
                  className={cx(
                    "h-11 md:h-[34px] rounded-lg border px-2 sm:px-4 font-mono text-[13px] transition-colors",
                    i === TIMES.length - 1 && "hidden sm:block",
                    t === time ? "border-lime bg-lime-chip text-lime" : "border-line bg-panel-2 text-fg hover:border-line-strong",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="flex flex-col rounded-card border border-line bg-panel-2/60 p-4 md:p-5" aria-live="polite">
          <p className="font-mono text-xs uppercase text-lime">Your slot</p>
          <p className="mt-3 hidden md:block font-display text-[31px] font-bold tracking-[-0.04em] text-fg">{seat}</p>
          {/* Fixed sample text, based on the real PC-04 rate: ₹60/hr × 2 hrs (prisma/seed.ts). */}
          <p className="mt-2 font-mono text-base text-fg">{seat} · 2 hrs · ₹120</p>
          <p className="mt-2 font-mono text-xs text-muted">
            {date}&nbsp;&nbsp;/&nbsp;&nbsp;{time}–{addTwoHours(time)}
          </p>
          <hr className="my-5 hidden md:block border-line" />
          <p className="hidden md:block text-fg-2">
            {seatInfo.kind === "ps5" ? "PS5 Console" : "Gaming PC"} • 2-hour session
          </p>
          <LinkButton href="/gaming" arrow block size="md" className="mt-6 md:mt-auto">
            Confirm Booking
          </LinkButton>
        </aside>
      </div>
    </div>
  );
}
