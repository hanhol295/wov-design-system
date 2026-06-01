import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonPrimitiveProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function ButtonPrimitive({
  children,
  type = "button",
  ...buttonProps
}: ButtonPrimitiveProps) {
  return (
    <button type={type} {...buttonProps}>
      {children}
    </button>
  );
}
