import { cn } from "../../utils/cn";
import { CommerceTag } from "./CommerceTag";

export interface MarketTrendPoint {
  date: string;
  price: number;
}

export interface MarketTrendProps {
  title?: string;
  currentPrice: number;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
  retentionRate?: number;
  trendPercent?: number;
  history: MarketTrendPoint[];
  className?: string;
}

/**
 * Xianyu-inspired AI Market Price Radar:
 * Visualizes 7-day transaction prices + 3-zone bargain/fair/high gauge.
 */
export function MarketTrend({
  title = "AI 行情参考",
  currentPrice,
  avgPrice,
  minPrice,
  maxPrice,
  retentionRate,
  trendPercent,
  history,
  className,
}: MarketTrendProps) {
  const safeSpan = Math.max(1, maxPrice - minPrice);
  const ratio = Math.max(4, Math.min(96, ((currentPrice - minPrice) / safeSpan) * 100));

  const zoneLabel =
    ratio < 34 ? "超值捡漏价" : ratio < 68 ? "市场合理区间" : "略高于均价";

  // Build responsive SVG sparkline coordinates (viewBox 280 x 56)
  const w = 280;
  const h = 56;
  const prices = history.map((d) => d.price);
  const lo = Math.min(...prices, minPrice);
  const hi = Math.max(...prices, maxPrice);
  const ySpan = Math.max(1, hi - lo);
  const pts = history.map((pt, idx) => {
    const x = history.length > 1 ? (idx / (history.length - 1)) * w : w / 2;
    const y = h - 8 - ((pt.price - lo) / ySpan) * (h - 16);
    return { x, y, ...pt };
  });
  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaD = pts.length > 0 ? `${lineD} L${w},${h} L0,${h} Z` : "";

  return (
    <div data-slot="market-trend" className={cn("he-trend", className)}>
      <div className="he-trend__header">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <CommerceTag kind="ai">{title}</CommerceTag>
          <span style={{ fontSize: 12, color: "var(--he-text-2)", fontWeight: 500 }}>
            近7日均价 <strong className="he-tabular">¥{avgPrice.toLocaleString("zh-CN")}</strong>
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5 }}>
          {retentionRate !== undefined && (
            <span style={{ color: "var(--he-text-3)" }}>
              保值率 <strong style={{ color: "var(--he-text-1)" }}>{retentionRate}%</strong>
            </span>
          )}
          {trendPercent !== undefined && (
            <span
              className="he-tabular"
              style={{
                fontWeight: 700,
                color: trendPercent <= 0 ? "var(--he-trust-soft-fg)" : "var(--he-trade-soft-fg)",
              }}
            >
              {trendPercent > 0 ? `↑ +${trendPercent}%` : `↓ ${trendPercent}%`}
            </span>
          )}
        </div>
      </div>

      {/* Sparkline */}
      {pts.length > 1 && (
        <svg
          viewBox={`0 0 ${w} ${h}`}
          style={{ width: "100%", height: 56, overflow: "visible" }}
          aria-label="7日行情价格趋势"
        >
          <defs>
            <linearGradient id="he-trend-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--he-brand)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--he-brand)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaD} fill="url(#he-trend-fill)" />
          <path
            d={lineD}
            fill="none"
            stroke="var(--he-text-1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {pts.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={i === pts.length - 1 ? 3.5 : 2}
              fill={i === pts.length - 1 ? "var(--he-brand)" : "var(--he-surface-1)"}
              stroke="var(--he-text-1)"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      )}

      {/* 3-Zone Price Radar */}
      <div className="he-trend__bar-wrap">
        <div className="he-trend__pin" style={{ left: `${ratio}%` }}>
          <span className="he-trend__pin-label">当前 ¥{currentPrice.toLocaleString("zh-CN")} · {zoneLabel}</span>
          <span className="he-trend__pin-dot" />
        </div>
        <div className="he-trend__bar">
          <div className="he-trend__zone--deal" />
          <div className="he-trend__zone--fair" />
          <div className="he-trend__zone--high" />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 10.5,
            color: "var(--he-text-3)",
            marginTop: 5,
          }}
        >
          <span>捡漏 ¥{minPrice.toLocaleString("zh-CN")}</span>
          <span>合理区间</span>
          <span>偏高 ¥{maxPrice.toLocaleString("zh-CN")}</span>
        </div>
      </div>
    </div>
  );
}
