import type { ComponentPropsWithRef } from "react";

import { buttonStyles, type ButtonSize, type ButtonVariant } from "./button.styles";

interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({
        variant,
        size,
        className,
      })}
      {...props}
    >
      {children}
    </button>
  );
}
