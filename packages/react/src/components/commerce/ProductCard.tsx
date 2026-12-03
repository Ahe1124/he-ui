import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Avatar } from "../feedback/Feedback";

export interface ProductCardProps extends ComponentPropsWithRef<"article"> {
  layout?: "waterfall" | "shelf";
  interactive?: boolean;
  onPress?: () => void;
}

function ProductCardRoot({
  layout = "waterfall",
  interactive = true,
  onPress,
  className,
  children,
  onClick,
  ...rest
}: ProductCardProps) {
  return (
    <article
      data-slot="product-card"
      className={cn(
        "he-product-card",
        layout === "shelf" && "he-product-card--shelf",
        interactive && "he-product-card--interactive",
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        onPress?.();
      }}
      {...rest}
    >
      {children}
    </article>
  );
}

export interface ProductCardMediaProps extends ComponentPropsWithRef<"div"> {
  aspectRatio?: string;
  topLeftBadge?: ReactNode;
  topRightSlot?: ReactNode;
  bottomLeftBadge?: ReactNode;
}

function ProductCardMedia({
  aspectRatio = "3 / 4",
  topLeftBadge,
  topRightSlot,
  bottomLeftBadge,
  className,
  style,
  children,
  ...rest
}: ProductCardMediaProps) {
  return (
    <div
      className={cn("he-product-card__media", className)}
      style={{ aspectRatio, ...style }}
      {...rest}
    >
      <div className="he-product-card__media-inner">{children}</div>
      {topLeftBadge && <div className="he-product-card__corner-tl">{topLeftBadge}</div>}
      {topRightSlot && <div className="he-product-card__corner-tr">{topRightSlot}</div>}
      {bottomLeftBadge && (
        <div className="he-product-card__corner-bl">{bottomLeftBadge}</div>
      )}
    </div>
  );
}

function ProductCardBody({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div className={cn("he-product-card__body", className)} {...rest}>
      {children}
    </div>
  );
}

function ProductCardTitle({ className, children, ...rest }: ComponentPropsWithRef<"h4">) {
  return (
    <h4 className={cn("he-product-card__title", className)} {...rest}>
      {children}
    </h4>
  );
}

function ProductCardTags({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
}

function ProductCardPriceRow({ className, children, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div
      className={className}
      style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 6 }}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface ProductCardSellerProps extends ComponentPropsWithRef<"div"> {
  name: string;
  avatarColor?: string;
  creditLabel?: string;
  rightText?: ReactNode;
}

function ProductCardSeller({
  name,
  avatarColor,
  creditLabel,
  rightText,
  className,
  ...rest
}: ProductCardSellerProps) {
  return (
    <div className={cn("he-product-card__seller", className)} {...rest}>
      <div className="he-product-card__seller-info">
        <Avatar name={name} size={18} color={avatarColor} />
        <span className="he-product-card__seller-name">{name}</span>
        {creditLabel && (
          <span
            style={{
              fontSize: 10,
              padding: "1px 4px",
              borderRadius: 4,
              backgroundColor: "var(--he-credit-soft)",
              color: "var(--he-credit-soft-fg)",
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {creditLabel}
          </span>
        )}
      </div>
      {rightText && <span style={{ flexShrink: 0 }}>{rightText}</span>}
    </div>
  );
}

export const ProductCard = Object.assign(ProductCardRoot, {
  Media: ProductCardMedia,
  Body: ProductCardBody,
  Title: ProductCardTitle,
  Tags: ProductCardTags,
  PriceRow: ProductCardPriceRow,
  Seller: ProductCardSeller,
});
