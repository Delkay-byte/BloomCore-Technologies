import Link from "next/link";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "btn-shine bg-accent text-accent-contrast hover:bg-accent-strong shadow-[0_14px_30px_-16px_rgba(183,139,69,0.7)] hover:shadow-[0_18px_40px_-16px_rgba(183,139,69,0.85)] active:translate-y-px",
  secondary:
    "btn-shine bg-surface-2 text-foreground ring-1 ring-inset ring-line-strong hover:bg-surface-3 hover:ring-gold/50 active:translate-y-px",
  outline:
    "btn-shine border border-line-strong bg-transparent text-foreground hover:border-gold/70 hover:bg-surface-2 active:translate-y-px",
  ghost: "text-foreground hover:bg-surface-2 active:translate-y-px",
  inverse:
    "btn-shine bg-accent-contrast text-accent hover:bg-surface-3 active:translate-y-px",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[0.875rem]",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-[3.35rem] px-7 text-[1rem]",
};

const baseStyles =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.012em] transition-[background-color,color,border-color,transform,box-shadow] duration-200 " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold " +
  "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return <button className={buttonClasses({ variant, size, className })} {...props} />;
}

export type ButtonLinkProps = React.ComponentPropsWithoutRef<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size, className })} {...props} />;
}
