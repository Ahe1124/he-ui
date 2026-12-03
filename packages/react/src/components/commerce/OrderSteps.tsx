import { cn } from "../../utils/cn";

export interface OrderStepItem {
  title: string;
  desc?: string;
  time?: string;
  status: "done" | "current" | "pending";
}

export interface OrderStepsProps {
  steps: OrderStepItem[];
  className?: string;
}

export function OrderSteps({ steps, className }: OrderStepsProps) {
  return (
    <div data-slot="order-steps" className={cn("he-steps", className)}>
      {steps.map((step, idx) => (
        <div key={idx} className={cn("he-step", `he-step--${step.status}`)}>
          <div className="he-step__node">
            {step.status === "done" ? "✓" : idx + 1}
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--he-text-1)" }}>
            {step.title}
          </div>
          {step.desc && (
            <div style={{ fontSize: 11, color: "var(--he-text-3)", lineHeight: 1.35 }}>
              {step.desc}
            </div>
          )}
          {step.time && (
            <div style={{ fontSize: 10.5, color: "var(--he-text-3)" }} className="he-tabular">
              {step.time}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
