"use client";

import { useEffect, useMemo, useState } from "react";
import { availableStartHours, formatHour } from "@/lib/time";
import {
  BOOKING_INPUT_CLASSES,
  ConfirmButton,
  DateChip,
  FieldCaption,
  SlotSummary,
  StationLegend,
  StationTile,
  StepHeading,
  StepIndicator,
  TimeSlot,
  hoursLabel,
  isProStation,
} from "@/components/gaming/booking-parts";
import { cx } from "@/components/ui/cx";
import { DurationSegment } from "@/components/gaming/booking-motion";
import { Pop, StaggerIn } from "@/components/gsap/motion";
import { ArrowUpRight } from "lucide-react";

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

// --- Display-only helpers (no booking logic) ---------------------------------

const DATE_CHIP_DAYS = 7;
const DURATION_OPTIONS = [1, 2, 3, 4];
const FORM_ID = "gaming-booking-form";

function isoFromDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Today + the next few days as YYYY-MM-DD, the same format todayISO() and the date input use. */
function upcomingDates(): string[] {
  const out: string[] = [];
  const base = new Date();
  for (let i = 0; i < DATE_CHIP_DAYS; i++) {
    out.push(isoFromDate(new Date(base.getFullYear(), base.getMonth(), base.getDate() + i)));
  }
  return out;
}

/** "Today" / "Tomorrow" / "Wed 16". */
function dateChipLabel(iso: string, index: number) {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = new Date(y, m - 1, d).toLocaleDateString("en-IN", { weekday: "short" });
  return `${weekday} ${d}`;
}

function dateSummaryLabel(iso: string) {
  const dates = upcomingDates();
  const i = dates.indexOf(iso);
  if (i >= 0) return dateChipLabel(iso, i);
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

const hh = (h: number) => `${String(h).padStart(2, "0")}:00`;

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


  // --- Display-only derived values ------------------------------------------
  const dateOptions = upcomingDates();
  const dateIsCustom = !dateOptions.includes(date);
  const currentStep: 1 | 2 | 3 = !selectedStation ? 1 : startHour === null ? 2 : 3;
  const whenLine = `${dateSummaryLabel(date)} · ${
    startHour === null ? "Pick a start time" : `${hh(startHour)}–${hh(startHour + durationHours)}`
  } · ${hoursLabel(durationHours)}`;
  const confirmDisabled = !selectedStation || startHour === null || submitting;

  /** Why a start time can't be picked, for the sub-label. Reads the same checks consecutiveFree uses. */
  const slotDisabledReason = (h: number): string | null => {
    if (consecutiveFree(h, durationHours)) return null;
    if (isPastHour(h)) return "Past";
    if (busyHours.has(h)) return "Booked";
    return "Unavailable";
  };

  return (
    <div>
      <div className="rounded-card border border-line bg-panel p-4 md:p-6">
        <StepIndicator current={currentStep} />
        <hr className="my-5 border-line md:my-6" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,483fr)_minmax(0,437fr)_272px] lg:gap-5">
          {/* 01 Station */}
          <div className="space-y-4">
            <StepHeading index="01">Choose a station</StepHeading>
            <StationLegend />
            <StaggerIn className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:gap-3" stagger={0.05}>
              {stations.map((station) => (
                <Pop key={station.id} active={selectedStationId === station.id} className="flex">
                  <StationTile
                    station={station}
                    selected={selectedStationId === station.id}
                    pro={isProStation(station, stations)}
                    onSelect={() => setSelectedStationId(station.id)}
                  />
                </Pop>
              ))}
            </StaggerIn>
          </div>

          {/* 02 Date & time */}
          <div className="space-y-5">
            <StepHeading index="02">Pick date &amp; time</StepHeading>

            <div>
              <FieldCaption>Date</FieldCaption>
              <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0">
                {dateOptions.map((iso, i) => (
                  <Pop key={iso} active={date === iso} className="flex shrink-0">
                    <DateChip label={dateChipLabel(iso, i)} selected={date === iso} onSelect={() => setDate(iso)} />
                  </Pop>
                ))}
                <label
                  className={cx(
                    "relative flex h-11 shrink-0 items-center rounded-lg border px-2.5 font-mono text-xs",
                    dateIsCustom ? "border-lime bg-lime text-ink" : "border-line bg-panel-2 text-fg hover:border-line-strong",
                  )}
                >
                  <span className="sr-only">Other date</span>
                  <input
                    type="date"
                    min={todayISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={cx("bg-transparent outline-none", dateIsCustom ? "scheme-light" : "scheme-dark")}
                  />
                </label>
              </div>
            </div>

            <div>
              <FieldCaption>Duration</FieldCaption>
              <DurationSegment options={DURATION_OPTIONS} value={durationHours} onChange={setDurationHours} />
            </div>

            <div>
              <FieldCaption>Start time</FieldCaption>
              {loadingSlots ? (
                <p className="text-sm text-muted">Checking availability…</p>
              ) : (
                <StaggerIn className="grid grid-cols-3 gap-2" stagger={0.025} y={10} duration={0.4}>
                  {hours.map((h) => (
                    <Pop key={h} active={startHour === h} className="flex [&>button]:flex-1">
                      <TimeSlot
                        label={formatHour(h)}
                        disabledReason={slotDisabledReason(h)}
                        selected={startHour === h}
                        onSelect={() => setStartHour(h)}
                      />
                    </Pop>
                  ))}
                </StaggerIn>
              )}
              <p className="mt-3 text-[15px] text-fg-2">Times are local to the café (IST).</p>
            </div>
          </div>

          {/* 03 Confirm: summary + the details form (same fields and handler as before) */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="mb-4 hidden lg:block">
              <StepHeading index="03">Confirm</StepHeading>
            </div>
            <form
              id={FORM_ID}
              onSubmit={handleSubmit}
              className="space-y-4 rounded-card border border-line-strong bg-ink p-5"
            >
              <div className="lg:hidden">
                <StepHeading index="03">Confirm</StepHeading>
              </div>
              <SlotSummary
                station={selectedStation}
                whenLine={whenLine}
                rate={selectedStation?.hourlyRate ?? 0}
                durationHours={durationHours}
                total={total}
              />
              <div>
                <FieldCaption htmlFor="booking-name">Full name</FieldCaption>
                <input
                  id="booking-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className={BOOKING_INPUT_CLASSES}
                />
              </div>
              <div>
                <FieldCaption htmlFor="booking-phone">Phone number</FieldCaption>
                <input
                  id="booking-phone"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className={BOOKING_INPUT_CLASSES}
                />
              </div>

              {result && (
                <div
                  role="status"
                  className={`rounded-[11px] px-4 py-3 text-sm font-medium ${
                    result.ok
                      ? "border border-lime-edge bg-lime-tint text-lime"
                      : "border border-danger/60 bg-danger/10 text-danger-text"
                  }`}
                >
                  {result.message}
                </div>
              )}

              <ConfirmButton submitting={submitting} disabled={confirmDisabled} />
            </form>
          </div>
        </div>
      </div>

      {/* Mobile sticky summary bar. It is sticky (not fixed) inside the booking
          block, so it stops at the end of this block and never covers the
          sections below or the footer. Its Confirm submits the same form. */}
      <div className="sticky bottom-0 z-40 -mx-5 mt-4 flex items-center justify-between gap-3 border-t border-line bg-ink/95 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:-mx-10 md:px-10 lg:hidden">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-fg-2">Your slot</p>
          <p className="truncate font-mono text-sm text-fg">
            {selectedStation
              ? `${selectedStation.name} · ${hoursLabel(durationHours)} · ₹${total}`
              : "Select a station to start"}
          </p>
        </div>
        <button
          type="submit"
          form={FORM_ID}
          disabled={confirmDisabled}
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-lime px-5 text-base font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "Booking…" : "Confirm"}
          {submitting ? null : <ArrowUpRight aria-hidden className="size-[18px]" />}
        </button>
      </div>
    </div>
  );
}
