import type { ComponentPropsWithRef } from "react";
import { cn } from "../../utils/cn";

export interface PriceProps extends ComponentPropsWithRef<"div"> {
  value: number;
  originalPrice?: number;
  size?: "sm" | "md" | "lg" | "xl";
  tone?: "trade" | "ink" | "brand";
  prefixTag?: string;
  showSaved?: boolean;
  hideZeroDecimals?: boolean;
}

/**
 * Chinese E-Commerce Price Component:
 * Enforces 70% ¥ currency symbol scale, tabular-nums, and integer/decimal weight hierarchy.
 */
export function Price({
  value,
  originalPrice,
  size = "md",
  tone = "trade",
  prefixTag,
  showSaved = false,
  hideZeroDecimals = true,
  className,
  ...rest
}: PriceProps) {
  const formatted = value.toFixed(2);
  const [integerPart, decimalPart] = formatted.split(".");
  const showDecimal = !(hideZeroDecimals && decimalPart === "00");
  const saved = originalPrice && originalPrice > value ? Math.round(originalPrice - value) : 0;

  return (
    <div
      data-slot="price"
      className={cn("he-price", `he-price--${size}`, `he-price--${tone}`, className)}
      {...rest}
    >
      {prefixTag && <span className="he-price__prefix">{prefixTag}</span>}
      <span className="he-price__main">
        <span className="he-price__symbol" aria-hidden="true">
          ¥
        </span>
        <span>{Number(integerPart).toLocaleString("zh-CN")}</span>
        {showDecimal && <span className="he-price__decimal">.{decimalPart}</span>}
      </span>
      {originalPrice !== undefined && originalPrice > value && (
        <span className="he-price__original">¥{originalPrice.toLocaleString("zh-CN")}</span>
      )}
      {showSaved && saved > 0 && (
        <span className="he-price__saved">省 ¥{saved}</span>
      )}
    </div>
  );
}
