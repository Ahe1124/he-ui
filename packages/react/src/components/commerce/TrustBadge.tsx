import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Avatar, AvatarGroup } from "../feedback/Feedback";

export type TrustBadgeType = "credit" | "verified" | "official" | "local" | "fast-ship";

export interface TrustBadgeProps extends ComponentPropsWithRef<"span"> {
  type?: TrustBadgeType;
  label: ReactNode;
  score?: string;
  icon?: ReactNode;
}

export function TrustBadge({
  type = "verified",
  label,
  score,
  icon,
  className,
  ...rest
}: TrustBadgeProps) {
  return (
    <span
      data-slot="trust-badge"
      className={cn("he-trust", `he-trust--${type}`, className)}
      {...rest}
    >
      {icon ?? (
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 1.5L13.5 3.6V7.7C13.5 11.1 11.1 13.9 8 14.8C4.9 13.9 2.5 11.1 2.5 7.7V3.6L8 1.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M5.7 8.1L7.3 9.7L10.5 6.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span>{label}</span>
      {score && <span style={{ opacity: 0.88 }}>· {score}</span>}
    </span>
  );
}

export interface SocialProofProps extends ComponentPropsWithRef<"div"> {
  avatars?: { name: string; color?: string }[];
  text: ReactNode;
}

export function SocialProof({
  avatars = [{ name: "阿泽" }, { name: "橘子" }, { name: "Lin" }],
  text,
  className,
  ...rest
}: SocialProofProps) {
  return (
    <div className={cn("he-social-proof", className)} {...rest}>
      <AvatarGroup>
        {avatars.map((a, i) => (
          <Avatar key={i} name={a.name} color={a.color} size={22} />
        ))}
      </AvatarGroup>
      <span>{text}</span>
    </div>
  );
}
