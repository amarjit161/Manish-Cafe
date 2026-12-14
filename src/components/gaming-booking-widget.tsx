"use client";

import { useEffect, useMemo, useState } from "react";
import { availableStartHours, formatHour } from "@/lib/time";
import { TiltCard } from "@/components/gsap/tilt-card";
import { Reveal } from "@/components/gsap/reveal";

type Station = {
  id: string;
  name: string;
  type: "PC" | "CONSOLE";
  specs: string;
  hourlyRate: number;
};

function todayISO() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function GamingBookingWidget({ stations }: { stations: Station[] }) {
  const [selectedStationId, setSelectedStationId] = useState(stations[0]?.id ?? "");
  const [date, setDate] = useState(todayISO());
  const [busyHours, setBusyHours] = useState<Set<number>>(new Set());
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [startHour, setStartHour] = useState<number | null>(null);
  const [durationHours, setDurationHours] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  const selectedStation = stations.find((s) => s.id === selectedStationId) ?? null;
  const hours = useMemo(() => availableStartHours(), []);

  useEffect(() => {
    if (!selectedStationId || !date) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- resetting UI state for a new fetch triggered by station/date change
    setLoadingSlots(true);
    setStartHour(null);
    fetch(`/api/bookings?stationId=${selectedStationId}&date=${date}`)
      .then((r) => r.json())
      .then((data: { bookings: { startAt: string; endAt: string }[] }) => {
        const busy = new Set<number>();
        for (const b of data.bookings ?? []) {
          const start = new Date(b.startAt);
          const end = new Date(b.endAt);
          for (let h = start.getHours(); h < end.getHours(); h++) busy.add(h);
        }
        setBusyHours(busy);
      })
      .finally(() => setLoadingSlots(false));
  }, [selectedStationId, date]);

  const isPastHour = (hour: number) => {
    const now = new Date();
    const todayStr = todayISO();
    if (date !== todayStr) return false;
    return hour <= now.getHours();
  };

  const consecutiveFree = (start: number, duration: number) => {
    for (let h = start; h < start + duration; h++) {
      if (!hours.includes(h) || busyHours.has(h) || isPastHour(h)) return false;
    }
    return true;
  };

  const total = selectedStation ? selectedStation.hourlyRate * durationHours : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedStation || startHour === null) return;
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stationId: selectedStation.id,
          customerName,
          customerPhone,
          date,
          startHour,
          durationHours,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult({ ok: false, message: data.error ?? "Something went wrong" });
      } else {
        setResult({
          ok: true,
          message: `Booked! ${selectedStation.name} on ${date} from ${formatHour(startHour)} for ${durationHours}h. Total ₹${total}. Please arrive 5 minutes early — payment at counter.`,
        });
        setCustomerName("");
        setCustomerPhone("");
        setStartHour(null);
        setBusyHours((prev) => {
          const next = new Set(prev);
          for (let h = startHour; h < startHour + durationHours; h++) next.add(h);
          return next;
        });
      }
    } catch {
      setResult({ ok: false, message: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8">
      {/* Station picker */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl font-bold tracking-[-0.04em] text-fg">1. Choose a Station</h3>
        <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stations.map((station) => {
            const active = selectedStationId === station.id;
            return (
              <TiltCard key={station.id} maxTilt={6}>
                <button
                  type="button"
                  onClick={() => setSelectedStationId(station.id)}
                  className={`w-full text-left p-4 rounded-[14px] border transition-all ${
                    active
                      ? "border-lime bg-lime-tint shadow-[0_0_28px_-8px_rgba(198,255,61,0.55)]"
                      : "border-line bg-panel hover:border-line-strong"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-fg">{station.name}</span>
                    <span className={`material-symbols-outlined ${active ? "text-lime" : "text-cyan"}`}>
                      {station.type === "PC" ? "desktop_windows" : "sports_esports"}
                    </span>
                  </div>
                  <p className="text-sm text-muted mb-2">{station.specs}</p>
                  <p className="font-mono text-sm text-lime">₹{station.hourlyRate}/hr</p>
                </button>
              </TiltCard>
            );
          })}
        </Reveal>
      </div>

      {/* Booking form */}
      <div className="bg-panel rounded-[20px] border border-line p-5 md:p-7 space-y-6">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-[-0.04em] text-fg mb-5">2. Pick Date &amp; Time</h3>
          <label className="block font-mono text-xs uppercase text-fg-2 mb-2">Date</label>
          <input
            type="date"
            min={todayISO()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full h-[52px] px-4 rounded-[11px] border border-line bg-panel-2 text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-line-strong focus:border-lime mb-5"
          />

          <label className="block font-mono text-xs uppercase text-fg-2 mb-2">Duration</label>
          <div className="flex gap-2 mb-5">
            {[1, 2, 3, 4].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDurationHours(d)}
                className={`flex-1 h-11 rounded-lg font-mono text-sm border transition-colors ${
                  durationHours === d
                    ? "bg-lime text-ink border-lime"
                    : "border-line bg-panel-2 text-fg hover:border-line-strong"
                }`}
              >
                {d}h
              </button>
            ))}
          </div>

          <label className="block font-mono text-xs uppercase text-fg-2 mb-2">Start Time</label>
          {loadingSlots ? (
            <p className="text-sm text-muted">Checking availability…</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {hours.map((h) => {
                const disabled = !consecutiveFree(h, durationHours);
                return (
                  <button
                    key={h}
                    type="button"
                    disabled={disabled}
                    onClick={() => setStartHour(h)}
                    className={`h-11 px-2 whitespace-nowrap rounded-lg font-mono text-xs border transition-colors ${
                      disabled
                        ? "border-line/50 text-muted/50 bg-transparent cursor-not-allowed line-through"
                        : startHour === h
                          ? "bg-lime-chip text-lime border-lime"
                          : "border-line bg-panel-2 text-fg hover:border-line-strong"
                    }`}
                  >
                    {formatHour(h)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-6 border-t border-line">
          <h3 className="font-display text-2xl font-bold tracking-[-0.04em] text-fg">3. Your Details</h3>
          <div>
            <label className="block font-mono text-xs uppercase text-fg-2 mb-2">Full Name</label>
            <input
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Your name"
              className="w-full h-[52px] px-4 rounded-[11px] border border-line bg-panel-2 text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-line-strong focus:border-lime"
            />
          </div>
          <div>
            <label className="block font-mono text-xs uppercase text-fg-2 mb-2">Phone Number</label>
            <input
              required
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full h-[52px] px-4 rounded-[11px] border border-line bg-panel-2 text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-line-strong focus:border-lime"
            />
          </div>

          <div className="flex items-center justify-between bg-panel-2 rounded-[11px] px-4 py-3 border border-line">
            <span className="font-mono text-xs uppercase text-fg-2">Total Amount</span>
            <span className="font-mono text-2xl text-lime">₹{total}</span>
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
            disabled={!selectedStation || startHour === null || submitting}
            className="w-full h-[52px] inline-flex items-center justify-center rounded-full bg-lime text-ink font-bold text-base hover:shadow-[0_0_28px_-4px_rgba(198,255,61,0.65)] active:scale-[0.98] transition-[box-shadow,transform] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          >
            {submitting ? "Booking…" : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}
