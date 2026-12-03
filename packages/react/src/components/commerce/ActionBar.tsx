import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Button } from "../button/Button";

export interface ActionBarIconItem {
  key: string;
  icon: ReactNode;
  label: string;
  count?: number;
  active?: boolean;
  onClick?: () => void;
}

export interface ActionBarCta {
  label: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export interface ActionBarProps {
  actions?: ActionBarIconItem[];
  secondaryCta?: ActionBarCta;
  primaryCta?: ActionBarCta;
  priceSummary?: ReactNode;
  sticky?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ActionBar({
  actions = [],
  secondaryCta,
  primaryCta,
  priceSummary,
  sticky = false,
  className,
  style,
}: ActionBarProps) {
  return (
    <div
      data-slot="action-bar"
      className={cn("he-actionbar", sticky && "he-actionbar--sticky", className)}
      style={style}
    >
      {actions.length > 0 && (
        <div className="he-actionbar__icons">
          {actions.map((item) => (
            <button
              key={item.key}
              type="button"
              className="he-actionbar__icon-btn"
              data-active={item.active ? "true" : undefined}
              onClick={item.onClick}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.count !== undefined && item.count > 0 && (
                <span className="he-actionbar__count">{item.count > 99 ? "99+" : item.count}</span>
              )}
            </button>
          ))}
        </div>
      )}
      {priceSummary && <div style={{ marginRight: "auto" }}>{priceSummary}</div>}
      <div className="he-actionbar__ctas">
        {secondaryCta && (
          <Button
            variant="brand"
            shape="pill"
            isDisabled={secondaryCta.disabled}
            onPress={secondaryCta.onClick}
          >
            {secondaryCta.label}
          </Button>
        )}
        {primaryCta && (
          <Button
            variant="ink"
            shape="pill"
            isDisabled={primaryCta.disabled}
            onPress={primaryCta.onClick}
          >
            {primaryCta.label}
          </Button>
        )}
      </div>
    </div>
  );
}
