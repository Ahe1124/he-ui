import type { ComponentPropsWithRef, ReactNode } from "react";
import { useId } from "react";
import {
  Checkbox as AriaCheckbox,
  Switch as AriaSwitch,
  Tab as AriaTab,
  TabList as AriaTabList,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
} from "react-aria-components";
import { cn } from "../../utils/cn";
import { Button } from "../button/Button";

/* ---------------- Input ---------------- */
export interface InputProps extends Omit<ComponentPropsWithRef<"input">, "size" | "prefix"> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  size?: "sm" | "md" | "lg";
  clearable?: boolean;
  onClear?: () => void;
}

export function Input({
  label,
  description,
  errorMessage,
  prefix,
  suffix,
  size = "md",
  clearable,
  onClear,
  value,
  className,
  id,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hasValue = value !== undefined && String(value).length > 0;

  return (
    <div className={cn("he-field", className)}>
      {label && (
        <label htmlFor={inputId} className="he-field__label">
          {label}
        </label>
      )}
      <div
        className={cn(
          "he-input-wrap",
          size !== "md" && `he-input-wrap--${size}`,
          Boolean(errorMessage) && "he-input-wrap--error",
        )}
      >
        {prefix && <span className="he-input__affix">{prefix}</span>}
        <input id={inputId} className="he-input" value={value} {...rest} />
        {clearable && hasValue && (
          <button
            type="button"
            aria-label="清空"
            onClick={onClear}
            style={{
              border: "none",
              background: "var(--he-fill-2)",
              color: "var(--he-text-3)",
              width: 18,
              height: 18,
              borderRadius: "9999px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        )}
        {suffix && <span className="he-input__affix">{suffix}</span>}
      </div>
      {errorMessage ? (
        <span className="he-field__error">{errorMessage}</span>
      ) : description ? (
        <span className="he-field__desc">{description}</span>
      ) : null}
    </div>
  );
}

/* ---------------- SearchBar (Xianyu-style Pill Search) ---------------- */
export interface SearchBarProps {
  value?: string;
  onChange?: (val: string) => void;
  onSearch?: (val: string) => void;
  placeholder?: string;
  searchLabel?: string;
  leadingIcon?: ReactNode;
  aiAction?: ReactNode;
  hotKeywords?: string[];
  className?: string;
}

export function SearchBar({
  value = "",
  onChange,
  onSearch,
  placeholder = "搜闲置、潮玩、99新数码...",
  searchLabel = "搜索",
  leadingIcon,
  aiAction,
  hotKeywords,
  className,
}: SearchBarProps) {
  return (
    <div className={cn("he-searchbar", className)}>
      <form
        className="he-searchbar__box"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch?.(value);
        }}
      >
        {leadingIcon}
        <input
          type="search"
          className="he-searchbar__input"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
        />
        {aiAction}
        <Button type="submit" variant="brand" shape="pill" size="sm">
          {searchLabel}
        </Button>
      </form>
      {hotKeywords && hotKeywords.length > 0 && (
        <div className="he-searchbar__tags">
          <span style={{ fontSize: 11.5, color: "var(--he-text-3)" }}>大家都在搜:</span>
          {hotKeywords.map((kw) => (
            <button
              key={kw}
              type="button"
              className="he-searchbar__hot"
              onClick={() => {
                onChange?.(kw);
                onSearch?.(kw);
              }}
            >
              {kw}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- Switch (React Aria) ---------------- */
export interface SwitchProps
  extends Omit<ComponentPropsWithRef<typeof AriaSwitch>, "className" | "children"> {
  label?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function Switch({ label, children, className, ...rest }: SwitchProps) {
  return (
    <AriaSwitch className={cn("he-switch", className)} {...rest}>
      <div className="he-switch__track">
        <div className="he-switch__thumb" />
      </div>
      {label ?? children}
    </AriaSwitch>
  );
}

/* ---------------- Checkbox (React Aria) ---------------- */
export interface CheckboxProps
  extends Omit<ComponentPropsWithRef<typeof AriaCheckbox>, "className" | "children"> {
  label?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function Checkbox({ label, children, className, ...rest }: CheckboxProps) {
  return (
    <AriaCheckbox className={cn("he-checkbox", className)} {...rest}>
      {({ isSelected }) => (
        <>
          <div className="he-checkbox__box" aria-hidden="true">
            {isSelected && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2.5 6.2L4.9 8.6L9.5 3.6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          {label ?? children}
        </>
      )}
    </AriaCheckbox>
  );
}

/* ---------------- Tabs (React Aria Compound) ---------------- */
export interface TabsProps extends Omit<ComponentPropsWithRef<typeof AriaTabs>, "className"> {
  className?: string;
}

function TabsRoot({ className, ...rest }: TabsProps) {
  return <AriaTabs className={cn("he-tabs", className)} {...rest} />;
}

export interface TabListProps<T extends object>
  extends Omit<ComponentPropsWithRef<typeof AriaTabList<T>>, "className"> {
  variant?: "pill" | "underline";
  className?: string;
}

function TabList<T extends object>({
  variant = "pill",
  className,
  ...rest
}: TabListProps<T>) {
  return (
    <AriaTabList
      className={cn("he-tabs__list", `he-tabs__list--${variant}`, className)}
      {...rest}
    />
  );
}

function Tab({
  className,
  ...rest
}: Omit<ComponentPropsWithRef<typeof AriaTab>, "className"> & { className?: string }) {
  return <AriaTab className={cn("he-tabs__tab", className)} {...rest} />;
}

function TabPanel({
  className,
  ...rest
}: Omit<ComponentPropsWithRef<typeof AriaTabPanel>, "className"> & { className?: string }) {
  return <AriaTabPanel className={cn("he-tabs__panel", className)} {...rest} />;
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabList,
  Tab,
  Panel: TabPanel,
});
