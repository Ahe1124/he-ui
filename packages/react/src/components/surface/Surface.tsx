import type { ComponentPropsWithRef } from "react";
import { cn } from "../../utils/cn";

export type SurfaceLevel = 1 | 2 | 3 | "overlay";

export interface SurfaceProps extends ComponentPropsWithRef<"div"> {
  level?: SurfaceLevel;
  bordered?: boolean;
  interactive?: boolean;
}

export function Surface({
  level = 1,
  bordered = true,
  interactive = false,
  className,
  children,
  ...rest
}: SurfaceProps) {
  return (
    <div
      data-slot="surface"
      className={cn(
        "he-surface",
        level === 2 && "he-surface--level-2",
        level === 3 && "he-surface--level-3",
        level === "overlay" && "he-surface--overlay",
        bordered && "he-surface--bordered",
        interactive && "he-surface--interactive",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
