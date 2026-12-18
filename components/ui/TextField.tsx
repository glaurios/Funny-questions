import type { InputHTMLAttributes } from "react";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function TextField({
  label,
  error,
  id,
  className = "",
  ...props
}: TextFieldProps) {
  const fieldId = id ?? props.name;
  const errorId = error && fieldId ? `${fieldId}-error` : undefined;

  return (
    <label className="block text-left" htmlFor={fieldId}>
      <span className="mb-2 block text-sm font-semibold text-white">{label}</span>
      <input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={`min-h-12 w-full rounded-2xl border bg-white/8 px-4 text-base text-white placeholder:text-muted/70 ${
          error ? "border-pink" : "border-white/15"
        } ${className}`}
        {...props}
      />
      {error ? (
        <span id={errorId} className="mt-2 block text-sm text-pink">
          {error}
        </span>
      ) : null}
    </label>
  );
}
