import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../utils/cn";

/* ---------------- Table (Arco-inspired Structured Data Table) ---------------- */
export interface TableColumn<T> {
  key: string;
  title: ReactNode;
  width?: number | string;
  align?: "left" | "center" | "right";
  render: (row: T) => ReactNode;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  className?: string;
}

export function Table<T>({ columns, data, rowKey, className }: TableProps<T>) {
  return (
    <div className={cn("he-table-wrap", className)}>
      <table className="he-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width, textAlign: col.align ?? "left" }}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((col) => (
                <td key={col.key} style={{ textAlign: col.align ?? "left" }}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- Descriptions (Arco-style Specs & Order Metadata) ---------------- */
export interface DescriptionItem {
  label: ReactNode;
  value: ReactNode;
}

export interface DescriptionsProps {
  items: DescriptionItem[];
  cols?: number;
  className?: string;
}

export function Descriptions({ items, cols = 2, className }: DescriptionsProps) {
  return (
    <div
      className={cn("he-descriptions", className)}
      style={{ "--he-desc-cols": cols } as CSSProperties}
    >
      {items.map((item, idx) => (
        <div key={idx} className="he-descriptions__item">
          <span className="he-descriptions__label">{item.label}</span>
          <span className="he-descriptions__value">{item.value}</span>
        </div>
      ))}
    </div>
  );
}
