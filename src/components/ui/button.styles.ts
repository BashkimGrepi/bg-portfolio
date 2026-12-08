import { cn } from "@/app/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "tertiary";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

const baseStyles = cn(
  "inline-flex shrink-0 items-center justify-center gap-2",
  "rounded-md font-medium whitespace-nowrap",
  "transition-colors duration-150",
  "disabled:pointer-events-none disabled:opacity-50",
  "motion-reduce:transition-none",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0",
);

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-light",

  secondary:
    "border border-muted/50 bg-transparent text-foreground hover:border-primary hover:bg-surface-elevated",

  tertiary: "bg-transparent text-primary-light hover:bg-primary/10",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-6 text-base",
  icon: "size-11",
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string | undefined;
}

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}): string {
  return cn(baseStyles, variants[variant], sizes[size], className);
}
