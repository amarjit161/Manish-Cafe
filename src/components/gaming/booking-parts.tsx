// Presentational pieces for the gaming booking widget. No state, no data
// fetching: everything comes in through props from GamingBookingWidget,
// which keeps all booking logic (handlers, fetch, payload, pricing).
import { ArrowRight, ArrowUpRight, Check, Gamepad2, Monitor, Wallet } from "lucide-react";
import { cx } from "@/components/ui/cx";

export type StationView = {
  id: string;
  name: string;
  type: "PC" | "CONSOLE";
  specs: string;
  hourlyRate: number;
};

/** Mono sub-heading inside the panel: "01  CHOOSE A STATION". */
export function StepHeading({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <h3 className="font-mono text-xs uppercase tracking-[0.06em] text-fg-2">
      <span className="mr-2.5">{index}</span>
      {children}
    </h3>
  );
}

/** Small mono label above a control group (DATE, DURATION, START TIME). */
export function FieldCaption({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  const Tag = htmlFor ? "label" : "p";
  return (
    <Tag htmlFor={htmlFor} className="mb-2 block font-mono text-xs uppercase tracking-[0.04em] text-fg-2">
      {children}
    </Tag>
  );
}

const STEPS = ["Station", "Date & time", "Confirm"] as const;

/** "01 STATION → 02 DATE & TIME → 03 CONFIRM", with the current step pill-highlighted. */
export function StepIndicator({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.04em]">
      {STEPS.map((label, i) => {
        const step = i + 1;
        const active = step === current;
        return (
          <li key={label} className="flex items-center gap-3">
            <span
              aria-current={active ? "step" : undefined}
              className={cx(
                "rounded-full",
                active ? "border border-lime-edge bg-lime-tint px-3 py-1.5 text-lime" : "text-fg-2",
              )}
            >
              0{step} {label}
            </span>
            {step < STEPS.length ? <ArrowRight aria-hidden className="size-3 text-fg-2" /> : null}
          </li>
        );
      })}
    </ol>
  );
}

/** Legend dots under "Choose a station". Only states the widget actually knows are listed. */
export function StationLegend() {
  return (
    <ul className="flex flex-wrap gap-4 font-mono text-xs text-fg-2">
      <li className="flex items-center gap-1.5">
        <span aria-hidden className="size-2 rounded-full border border-lime" />
        Available
      </li>
      {/* TODO: connect backend. Add a "Booked" legend item once per-station availability is known. */}
      <li className="flex items-center gap-1.5">
        <span aria-hidden className="size-2 rounded-full bg-lime" />
        Selected
      </li>
    </ul>
  );
}

export function StationTile({
  station,
  selected,
  onSelect,
}: {
  station: StationView;
  selected: boolean;
  onSelect: () => void;
}) {
  const isConsole = station.type === "CONSOLE";
  const Icon = isConsole ? Gamepad2 : Monitor;
  // TODO: connect backend. The widget only fetches bookings for the selected
  // station, so it can't tell whether other stations are booked. Once it can,
  // render the grey "BOOKED" state here (bg-panel-2, muted text, BOOKED tag).
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cx(
        "flex min-h-[128px] w-full flex-col rounded-[14px] border p-2.5 text-left transition-[background-color,border-color,box-shadow] md:p-3",
        selected
          ? "border-lime bg-lime text-ink shadow-[0_0_28px_-8px_rgba(198,255,61,0.55)]"
          : "border-lime-edge bg-lime-tint text-fg hover:border-lime",
      )}
    >
      <span className="flex w-full items-center justify-between gap-2">
        <Icon aria-hidden className={cx("size-[18px]", selected ? "text-ink" : isConsole ? "text-cyan" : "text-lime")} />
        {selected ? (
          <Check aria-hidden className="size-4" />
        ) : isConsole ? (
          <span className="rounded-md bg-cyan/15 px-1.5 py-0.5 font-mono text-[11px] text-cyan">PS5</span>
        ) : null}
      </span>
      <span className="mt-2 font-mono text-[15px] font-medium">{station.name}</span>
      <span className={cx("mt-1 text-[14.5px] leading-snug", selected ? "text-ink/80" : "text-fg-2")}>
        {station.specs}
      </span>
      <span className={cx("mt-auto pt-1.5 font-mono text-xs", selected ? "text-ink" : "text-lime")}>
        ₹{station.hourlyRate}/hr
      </span>
    </button>
  );
}

export function DateChip({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cx(
        "h-11 shrink-0 whitespace-nowrap rounded-lg border px-2.5 font-mono text-xs transition-colors",
        selected ? "border-lime bg-lime text-ink" : "border-line bg-panel-2 text-fg hover:border-line-strong",
      )}
    >
      <span suppressHydrationWarning>{label}</span>
    </button>
  );
}

export function DurationSegment({
  options,
  value,
  onChange,
}: {
  options: number[];
  value: number;
  onChange: (d: number) => void;
}) {
  return (
    <div role="group" aria-label="Duration" className="flex gap-1 rounded-xl border border-line bg-ink p-1">
      {options.map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => onChange(d)}
          aria-pressed={value === d}
          className={cx(
            "h-11 flex-1 rounded-lg font-mono text-xs transition-colors",
            value === d ? "bg-lime text-ink" : "bg-panel-2 text-fg hover:bg-line",
          )}
        >
          {d}h
        </button>
      ))}
    </div>
  );
}

export function TimeSlot({
  label,
  disabledReason,
  selected,
  onSelect,
}: {
  label: string;
  /** null when the slot can be picked; otherwise the sub-label to show. */
  disabledReason: string | null;
  selected: boolean;
  onSelect: () => void;
}) {
  const disabled = disabledReason !== null;
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onSelect}
      aria-pressed={selected}
      className={cx(
        "flex h-[52px] flex-col items-center justify-center rounded-lg border px-1 font-mono text-xs transition-colors",
        disabled
          ? "cursor-not-allowed border-line bg-transparent text-[#5B6375]"
          : selected
            ? "border-lime bg-lime-chip text-lime"
            : "border-line bg-panel-2 text-fg hover:border-line-strong",
      )}
    >
      <span className={disabled ? "line-through" : undefined}>{label}</span>
      {disabled ? <span className="mt-0.5 font-body text-xs">{disabledReason}</span> : null}
    </button>
  );
}

/** The "YOUR SLOT" summary card's top half: name, when, price breakdown and total. */
export function SlotSummary({
  station,
  whenLine,
  rate,
  durationHours,
  total,
}: {
  station: StationView | null;
  whenLine: string;
  rate: number;
  durationHours: number;
  total: number;
}) {
  if (!station) {
    return (
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.04em] text-fg-2">Your slot</p>
        <p className="mt-3 flex items-center gap-2 font-bold text-fg">
          <Monitor aria-hidden className="size-4 text-fg-2" />
          Select a station to start
        </p>
      </div>
    );
  }
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.04em] text-lime">Your slot</p>
      <p className="mt-2 font-display text-[34px] font-bold leading-tight tracking-[-0.04em] text-fg">{station.name}</p>
      <p className="mt-2 font-mono text-xs text-fg-2" suppressHydrationWarning>
        {whenLine}
      </p>
      <hr className="my-4 border-line" />
      <p className="font-mono text-xs text-fg-2">
        ₹{rate} × {hoursLabel(durationHours)} = ₹{total}
      </p>
      <div className="mt-4 flex items-baseline justify-between">
        <span className="font-mono text-xs uppercase text-fg-2">Total</span>
        <span className="font-mono text-[30px] leading-none text-lime">₹{total}</span>
      </div>
      <p className="mt-4 flex items-center gap-2 text-sm text-fg-2">
        <Wallet aria-hidden className="size-4" />
        Pay at the counter
      </p>
    </div>
  );
}

export function hoursLabel(h: number) {
  return `${h} hr${h === 1 ? "" : "s"}`;
}

/** Big lime submit button used in the summary card. */
export function ConfirmButton({ submitting, disabled }: { submitting: boolean; disabled: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-lime text-base font-bold text-ink transition-[box-shadow,transform] hover:shadow-[0_0_28px_-4px_rgba(198,255,61,0.65)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
    >
      {submitting ? "Booking…" : "Confirm Booking"}
      {submitting ? null : <ArrowUpRight aria-hidden className="size-[18px]" />}
    </button>
  );
}

export const BOOKING_INPUT_CLASSES =
  "w-full h-[52px] px-4 rounded-[11px] border border-line bg-panel-2 text-fg text-base placeholder:text-muted scheme-dark outline-none transition-[border-color,box-shadow] hover:border-line-strong focus:border-lime scroll-mb-28";
