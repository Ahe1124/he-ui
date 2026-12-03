import type { CSSProperties, ComponentPropsWithRef } from "react";
import { Children } from "react";
import { cn } from "../../utils/cn";

/* ---- AppShell (Arco-inspired Enterprise + Consumer App Frame) ---- */
function AppShellRoot({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div data-slot="app-shell" className={cn("he-shell", className)} {...rest}>
      {children}
    </div>
  );
}

function AppShellHeader({ className, children, ...rest }: ComponentPropsWithRef<"header">) {
  return (
    <header data-slot="app-shell-header" className={cn("he-shell__header", className)} {...rest}>
      {children}
    </header>
  );
}

function AppShellBody({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div className={cn("he-shell__body", className)} {...rest}>
      {children}
    </div>
  );
}

function AppShellSider({
  width = 240,
  className,
  style,
  children,
  ...rest
}: ComponentPropsWithRef<"aside"> & { width?: number | string }) {
  return (
    <aside
      data-slot="app-shell-sider"
      className={cn("he-shell__sider", className)}
      style={{ width, ...style }}
      {...rest}
    >
      {children}
    </aside>
  );
}

function AppShellContent({ className, children, ...rest }: ComponentPropsWithRef<"main">) {
  return (
    <main data-slot="app-shell-content" className={cn("he-shell__content", className)} {...rest}>
      {children}
    </main>
  );
}

export const AppShell = Object.assign(AppShellRoot, {
  Header: AppShellHeader,
  Body: AppShellBody,
  Sider: AppShellSider,
  Content: AppShellContent,
});

/* ---- Grid ---- */
export interface GridProps extends ComponentPropsWithRef<"div"> {
  cols?: number;
  gap?: number;
  minColWidth?: string;
}

export function Grid({
  cols,
  gap = 16,
  minColWidth,
  className,
  style,
  children,
  ...rest
}: GridProps) {
  const templateColumns = minColWidth
    ? `repeat(auto-fill, minmax(${minColWidth}, 1fr))`
    : cols
      ? `repeat(${cols}, minmax(0, 1fr))`
      : undefined;

  return (
    <div
      data-slot="grid"
      className={cn("he-grid", className)}
      style={
        {
          "--he-grid-gap": `${gap}px`,
          gridTemplateColumns: templateColumns,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
    </div>
  );
}

/* ---- Space (Arco spacing primitive) ---- */
export interface SpaceProps extends ComponentPropsWithRef<"div"> {
  direction?: "horizontal" | "vertical";
  size?: "xs" | "sm" | "md" | "lg" | number;
  align?: "start" | "center" | "end" | "stretch";
  wrap?: boolean;
}

const SPACE_MAP = { xs: 4, sm: 8, md: 12, lg: 20 } as const;

export function Space({
  direction = "horizontal",
  size = "sm",
  align = "center",
  wrap = false,
  className,
  style,
  children,
  ...rest
}: SpaceProps) {
  const gapPx = typeof size === "number" ? size : SPACE_MAP[size];
  return (
    <div
      data-slot="space"
      className={cn("he-space", className)}
      style={
        {
          "--he-space-gap": `${gapPx}px`,
          flexDirection: direction === "vertical" ? "column" : "row",
          alignItems: align,
          flexWrap: wrap ? "wrap" : "nowrap",
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
    </div>
  );
}

/* ---- Separator ---- */
export interface SeparatorProps extends ComponentPropsWithRef<"div"> {
  orientation?: "horizontal" | "vertical";
}

export function Separator({ orientation = "horizontal", className, ...rest }: SeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn("he-separator", `he-separator--${orientation}`, className)}
      {...rest}
    />
  );
}

/* ---- Masonry (Xianyu Non-Standard Product Waterfall) ---- */
export interface MasonryProps extends ComponentPropsWithRef<"div"> {
  cols?: number;
  colsMd?: number;
  colsLg?: number;
  gap?: number;
}

export function Masonry({
  cols = 2,
  colsMd = 3,
  colsLg = 4,
  gap = 14,
  className,
  style,
  children,
  ...rest
}: MasonryProps) {
  return (
    <div
      data-slot="masonry"
      className={cn("he-masonry", className)}
      style={
        {
          "--he-masonry-cols": cols,
          "--he-masonry-cols-md": colsMd,
          "--he-masonry-cols-lg": colsLg,
          "--he-masonry-gap": `${gap}px`,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {Children.map(children, (child, idx) =>
        child ? (
          <div key={idx} className="he-masonry__item">
            {child}
          </div>
        ) : null,
      )}
    </div>
  );
}
