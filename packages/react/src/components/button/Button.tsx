import type { ComponentPropsWithRef, ReactNode } from "react";
import { Button as AriaButton } from "react-aria-components";
import { cn } from "../../utils/cn";

export type ButtonVariant =
  | "brand"
  | "ink"
  | "trade"
  | "secondary"
  | "soft"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonShape = "default" | "pill";

export interface ButtonProps
  extends Omit<ComponentPropsWithRef<typeof AriaButton>, "className" | "children"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  isLoading?: boolean;
  isIconOnly?: boolean;
  fullWidth?: boolean;
  startContent?: ReactNode;
  endContent?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function Button({
  variant = "secondary",
  size = "md",
  shape = "default",
  isLoading = false,
  isIconOnly = false,
  fullWidth = false,
  startContent,
  endContent,
  isDisabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <AriaButton
      isDisabled={isDisabled || isLoading}
      data-slot="button"
      data-loading={isLoading ? "true" : undefined}
      className={cn(
        "he-btn",
        `he-btn--${variant}`,
        `he-btn--${size}`,
        shape === "pill" && "he-btn--pill",
        isIconOnly && "he-btn--icon-only",
        fullWidth && "he-btn--full",
        className,
      )}
      {...rest}
    >
      {isLoading ? <span className="he-btn__spinner" aria-hidden="true" /> : startContent}
      {children}
      {!isLoading && endContent}
    </AriaButton>
  );
}

export interface ButtonGroupProps extends ComponentPropsWithRef<"div"> {
  className?: string;
}

export function ButtonGroup({ className, children, ...rest }: ButtonGroupProps) {
  return (
    <div role="group" className={cn("he-btn-group", className)} {...rest}>
      {children}
    </div>
  );
}
