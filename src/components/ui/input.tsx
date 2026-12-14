import { CircleAlert, ChevronDown } from "lucide-react";
import { cx } from "./cx";

export const FIELD_CLASSES =
  "w-full rounded-field border bg-panel-2 text-fg text-base placeholder:text-muted outline-none transition-[border-color,box-shadow] focus:border-lime focus:shadow-[0_0_0_3px_rgba(198,255,61,0.12)]";

function borderFor(error?: string | boolean) {
  return error ? "border-danger bg-danger/[0.06]" : "border-line hover:border-line-strong";
}

export function FieldLabel({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block font-mono text-xs text-fg-2">
      {children}
    </label>
  );
}

/** Red helper text with an alert icon, matching the design's error state. */
export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="flex items-start gap-1.5 text-sm text-danger-text">
      <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
      {message}
    </p>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: React.ReactNode;
  /** Short fixed text before the value, e.g. "+91". */
  prefix?: string;
  /** Element at the right edge, e.g. a show-password toggle. */
  trailing?: React.ReactNode;
  error?: string | boolean;
  helper?: string;
  wrapperClassName?: string;
};

export function Input({
  label,
  prefix,
  trailing,
  error,
  helper,
  id,
  className,
  wrapperClassName,
  ...rest
}: InputProps) {
  const errorId = id && typeof error === "string" ? `${id}-error` : undefined;
  return (
    <div className={cx("space-y-2", wrapperClassName)}>
      {label ? <FieldLabel htmlFor={id}>{label}</FieldLabel> : null}
      <div className="relative">
        {prefix ? (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center gap-3 pl-4 text-base text-fg">
            {prefix}
            <span className="h-5 w-px bg-line-strong" aria-hidden />
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={cx(
            FIELD_CLASSES,
            borderFor(error),
            "h-[52px] px-4",
            prefix && "pl-[4.25rem]",
            trailing ? "pr-12" : null,
            className,
          )}
          {...rest}
        />
        {trailing ? <div className="absolute inset-y-0 right-2 flex items-center">{trailing}</div> : null}
      </div>
      {typeof error === "string" ? <FieldError id={errorId} message={error} /> : null}
      {helper && !error ? <p className="text-sm text-muted">{helper}</p> : null}
    </div>
  );
}

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: React.ReactNode };

export function Textarea({ label, id, className, ...rest }: TextareaProps) {
  return (
    <div className="space-y-2">
      {label ? <FieldLabel htmlFor={id}>{label}</FieldLabel> : null}
      <textarea id={id} className={cx(FIELD_CLASSES, borderFor(), "min-h-[108px] px-4 py-3", className)} {...rest} />
    </div>
  );
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & { label?: React.ReactNode };

export function Select({ label, id, className, children, ...rest }: SelectProps) {
  return (
    <div className="space-y-2">
      {label ? <FieldLabel htmlFor={id}>{label}</FieldLabel> : null}
      <div className="relative">
        <select
          id={id}
          className={cx(FIELD_CLASSES, borderFor(), "h-[52px] appearance-none px-4 pr-11", className)}
          {...rest}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-fg-2"
        />
      </div>
    </div>
  );
}
