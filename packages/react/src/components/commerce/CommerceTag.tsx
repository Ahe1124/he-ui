import type { ComponentPropsWithRef, ReactNode } from "react";
import { Children } from "react";
import { cn } from "../../utils/cn";

export type CommerceTagKind = "promo" | "service" | "trust" | "condition" | "ai";

export interface CommerceTagProps extends ComponentPropsWithRef<"span"> {
  kind?: CommerceTagKind;
  icon?: ReactNode;
}

export function CommerceTag({
  kind = "service",
  icon,
  className,
  children,
  ...rest
}: CommerceTagProps) {
  return (
    <span
      data-slot="commerce-tag"
      className={cn("he-ctag", `he-ctag--${kind}`, className)}
      {...rest}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}

export interface CommerceTagGroupProps extends ComponentPropsWithRef<"div"> {
  /** Enforces anti-clutter standard by capping visible tags on product cards */
  max?: number;
}

export function CommerceTagGroup({
  max = 2,
  className,
  children,
  ...rest
}: CommerceTagGroupProps) {
  const items = Children.toArray(children).slice(0, max);
  return (
    <div className={cn("he-ctag-group", className)} {...rest}>
      {items}
    </div>
  );
}
