import { useState } from "react";
import { cn } from "../../utils/cn";

export interface SkuOption {
  id: string;
  label: string;
  sublabel?: string;
  priceDelta?: number;
  badge?: string;
  disabled?: boolean;
}

export interface SkuSelectorProps {
  label?: string;
  options: SkuOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}

export function SkuSelector({
  label = "成色与版本规格",
  options,
  value,
  defaultValue,
  onChange,
  className,
}: SkuSelectorProps) {
  const [inner, setInner] = useState(defaultValue ?? options.find((o) => !o.disabled)?.id ?? "");
  const current = value ?? inner;

  const handleSelect = (id: string) => {
    if (value === undefined) setInner(id);
    onChange?.(id);
  };

  return (
    <div data-slot="sku-selector" className={cn("he-sku", className)}>
      {label && <span className="he-sku__label">{label}</span>}
      <div className="he-sku__grid" role="radiogroup" aria-label={label}>
        {options.map((opt) => {
          const selected = opt.id === current;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={opt.disabled}
              data-selected={selected ? "true" : undefined}
              className="he-sku__option"
              onClick={() => handleSelect(opt.id)}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{opt.label}</span>
                {opt.badge && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "1px 5px",
                      borderRadius: 4,
                      backgroundColor: "var(--he-trade-soft)",
                      color: "var(--he-trade-soft-fg)",
                    }}
                  >
                    {opt.badge}
                  </span>
                )}
              </div>
              {opt.sublabel && (
                <span style={{ fontSize: 11, color: "var(--he-text-3)" }}>
                  {opt.sublabel}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
