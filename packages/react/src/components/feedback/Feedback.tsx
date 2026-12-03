import type { CSSProperties, ComponentPropsWithRef, ReactNode } from "react";
import { createContext, useCallback, useContext, useState } from "react";
import {
  Dialog as AriaDialog,
  Heading as AriaHeading,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
} from "react-aria-components";
import { cn } from "../../utils/cn";

/* ---------------- Modal (React Aria Accessible Dialog) ---------------- */
export interface ModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  size?: "sm" | "md" | "lg";
  isDismissable?: boolean;
  children: ReactNode;
  className?: string;
}

function ModalRoot({
  isOpen,
  onOpenChange,
  size = "md",
  isDismissable = true,
  children,
  className,
}: ModalProps) {
  return (
    <AriaModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable={isDismissable}
      className="he-modal-backdrop"
    >
      <AriaModal
        className={cn(
          "he-modal",
          size === "sm" && "he-modal--sm",
          size === "lg" && "he-modal--lg",
          className,
        )}
      >
        <AriaDialog style={{ outline: "none", display: "flex", flexDirection: "column", maxHeight: "inherit" }}>
          {children}
        </AriaDialog>
      </AriaModal>
    </AriaModalOverlay>
  );
}

function ModalHeader({
  title,
  subtitle,
  onClose,
  children,
}: {
  title?: ReactNode;
  subtitle?: ReactNode;
  onClose?: () => void;
  children?: ReactNode;
}) {
  return (
    <div className="he-modal__header">
      <div>
        {title && <AriaHeading slot="title" className="he-modal__title">{title}</AriaHeading>}
        {subtitle && (
          <div style={{ fontSize: 12.5, color: "var(--he-text-3)", marginTop: 2 }}>
            {subtitle}
          </div>
        )}
        {children}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭"
          style={{
            border: "none",
            background: "var(--he-fill-1)",
            color: "var(--he-text-2)",
            width: 30,
            height: 30,
            borderRadius: "9999px",
            cursor: "pointer",
            fontSize: 14,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

function ModalBody({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div className={cn("he-modal__body", className)} {...rest}>
      {children}
    </div>
  );
}

function ModalFooter({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div className={cn("he-modal__footer", className)} {...rest}>
      {children}
    </div>
  );
}

export const Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
});

/* ---------------- Toast ---------------- */
export interface ToastPayload {
  id: string;
  title: string;
  description?: string;
  tone?: "brand" | "trade" | "trust";
}

interface ToastContextValue {
  push: (toast: Omit<ToastPayload, "id">) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastPayload[]>([]);

  const push = useCallback((toast: Omit<ToastPayload, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="he-toast-viewport" aria-live="polite">
        {toasts.map((item) => (
          <div
            key={item.id}
            className={cn("he-toast", item.tone && `he-toast--${item.tone}`)}
          >
            <span className="he-toast__dot" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{item.title}</div>
              {item.description && (
                <div style={{ fontSize: 12, color: "var(--he-text-2)", marginTop: 2 }}>
                  {item.description}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      push: (_toast: Omit<ToastPayload, "id">) => {
        /* No-op outside ToastProvider */
      },
    };
  }
  return ctx;
}

/* ---------------- Badge, Avatar, AvatarGroup, Skeleton, Statistic ---------------- */
export interface BadgeProps extends ComponentPropsWithRef<"span"> {
  tone?: "neutral" | "brand" | "trade" | "trust" | "credit";
}

export function Badge({ tone = "neutral", className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn("he-badge", tone !== "neutral" && `he-badge--${tone}`, className)}
      {...rest}
    >
      {children}
    </span>
  );
}

export interface AvatarProps extends ComponentPropsWithRef<"div"> {
  name: string;
  size?: number;
  color?: string;
}

const AVATAR_COLORS = [
  "oklch(0.62 0.19 255)",
  "oklch(0.65 0.17 162)",
  "oklch(0.62 0.21 27)",
  "oklch(0.64 0.18 305)",
  "oklch(0.72 0.16 68)",
];

export function Avatar({ name, size = 28, color, className, style, ...rest }: AvatarProps) {
  const bg =
    color ?? AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
  return (
    <div
      className={cn("he-avatar", className)}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, Math.round(size * 0.42)),
        backgroundColor: bg,
        ...style,
      }}
      title={name}
      {...rest}
    >
      {name.slice(0, 1).toUpperCase()}
    </div>
  );
}

export function AvatarGroup({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div className={cn("he-avatar-group", className)} {...rest}>
      {children}
    </div>
  );
}

export function Skeleton({
  width = "100%",
  height = 16,
  radius,
  className,
  style,
}: {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn("he-skeleton", className)}
      style={{ width, height, borderRadius: radius, ...style }}
      aria-hidden="true"
    />
  );
}

export interface StatisticProps extends Omit<ComponentPropsWithRef<"div">, "prefix"> {
  label: ReactNode;
  value: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  delta?: string;
  deltaType?: "up" | "down";
}

export function Statistic({
  label,
  value,
  prefix,
  suffix,
  delta,
  deltaType = "up",
  className,
  ...rest
}: StatisticProps) {
  return (
    <div className={cn("he-stat", className)} {...rest}>
      <span className="he-stat__label">{label}</span>
      <div className="he-stat__value-row">
        <span className="he-stat__value">
          {prefix && (
            <span style={{ fontSize: "0.72em", fontWeight: 600, marginRight: 2 }}>
              {prefix}
            </span>
          )}
          {value}
          {suffix && (
            <span style={{ fontSize: "0.55em", fontWeight: 500, marginLeft: 4, color: "var(--he-text-3)" }}>
              {suffix}
            </span>
          )}
        </span>
        {delta && (
          <span className={cn("he-stat__delta", `he-stat__delta--${deltaType}`)}>
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
