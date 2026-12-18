import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const variantClass: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-14 w-full items-center justify-center rounded-2xl px-6 text-center text-base font-semibold tracking-wide disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-64 ${variantClass[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
