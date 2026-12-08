import Link from "next/link";
import type { ComponentProps } from "react";

import { buttonStyles, type ButtonSize, type ButtonVariant } from "./button.styles";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  target,
  rel,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      target={target}
      rel={target === "_blank" ? (rel ?? "noopener noreferrer") : rel}
      className={buttonStyles({
        variant,
        size,
        className,
      })}
    >
      {children}
    </Link>
  );
}
