import type { MockProduct } from "../data/mockProducts";

const PALETTES: Record<MockProduct["artworkVariant"], { bg1: string; bg2: string; accent: string; label: string }> = {
  leica: { bg1: "#1D1E22", bg2: "#353842", accent: "#E13B30", label: "LEICA · D-LUX" },
  macbook: { bg1: "#E9ECF2", bg2: "#CFD6E3", accent: "#1677FF", label: "M4 PRO · 14\"" },
  figure: { bg1: "#FFF3D6", bg2: "#FCD368", accent: "#FF5722", label: "LIMITED ART TOY" },
  sony: { bg1: "#EFECE6", bg2: "#DCD6CC", accent: "#2B2D33", label: "XM5 · STUDIO" },
  instax: { bg1: "#F4EBE1", bg2: "#DFC9B2", accent: "#7C4D2B", label: "INSTAX EVO" },
  keyboard: { bg1: "#E4E8F0", bg2: "#C8D1E0", accent: "#00B578", label: "75% CNC AL" },
  handheld: { bg1: "#E6F4F1", bg2: "#C5E4DD", accent: "#E60012", label: "OLED BUNDLE" },
  airpods: { bg1: "#232732", bg2: "#3A4052", accent: "#8DA2FB", label: "AIRPODS MAX" },
};

export function ProductArtwork({ variant }: { variant: MockProduct["artworkVariant"] }) {
  const p = PALETTES[variant];
  const isDark = variant === "leica" || variant === "airpods";

  return (
    <svg
      viewBox="0 0 320 360"
      preserveAspectRatio="xMidYMid slice"
      style={{ width: "100%", height: "100%", display: "block" }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.bg1} />
          <stop offset="100%" stopColor={p.bg2} />
        </linearGradient>
      </defs>
      <rect width="320" height="360" fill={`url(#bg-${variant})`} />
      <circle cx="255" cy="72" r="76" fill={p.accent} opacity="0.14" />
      <circle cx="62" cy="292" r="58" fill={p.accent} opacity="0.1" />

      {variant === "leica" && (
        <g transform="translate(52, 92)">
          <rect x="0" y="28" width="216" height="122" rx="18" fill="#111216" stroke="#4D515E" strokeWidth="3" />
          <rect x="18" y="14" width="60" height="18" rx="6" fill="#2A2D35" />
          <circle cx="116" cy="92" r="46" fill="#1E2027" stroke="#6C7284" strokeWidth="4" />
          <circle cx="116" cy="92" r="28" fill="#0B0C0E" stroke="#394050" strokeWidth="3" />
          <circle cx="106" cy="82" r="8" fill="#6AA8FF" opacity="0.5" />
          <circle cx="32" cy="54" r="10" fill={p.accent} />
        </g>
      )}

      {variant === "macbook" && (
        <g transform="translate(38, 86)">
          <rect x="20" y="12" width="204" height="132" rx="10" fill="#181A20" stroke="#4E5668" strokeWidth="3" />
          <rect x="29" y="21" width="186" height="114" rx="5" fill="#1E293B" />
          <circle cx="122" cy="78" r="34" fill="#38BDF8" opacity="0.22" />
          <path d="M4 150 H240 L226 168 H18 Z" fill="#9CA3AF" />
          <rect x="98" y="150" width="48" height="6" rx="3" fill="#4B5563" />
        </g>
      )}

      {variant === "figure" && (
        <g transform="translate(80, 62)">
          <rect x="44" y="18" width="72" height="72" rx="28" fill="#18181B" />
          <rect x="56" y="42" width="48" height="20" rx="10" fill="#FFE60F" />
          <circle cx="70" cy="52" r="4" fill="#18181B" />
          <circle cx="90" cy="52" r="4" fill="#18181B" />
          <rect x="36" y="96" width="88" height="92" rx="22" fill="#FF5722" />
          <rect x="52" y="114" width="56" height="36" rx="10" fill="#FFE60F" />
          <rect x="42" y="192" width="28" height="34" rx="10" fill="#18181B" />
          <rect x="90" y="192" width="28" height="34" rx="10" fill="#18181B" />
        </g>
      )}

      {(variant === "sony" || variant === "airpods") && (
        <g transform="translate(72, 68)">
          <path
            d="M32 108 C32 42, 144 42, 144 108"
            fill="none"
            stroke={isDark ? "#9CA3AF" : "#374151"}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <rect x="14" y="102" width="38" height="70" rx="19" fill={isDark ? "#4B5563" : "#1F2937"} />
          <rect x="124" y="102" width="38" height="70" rx="19" fill={isDark ? "#4B5563" : "#1F2937"} />
          <circle cx="33" cy="137" r="10" fill={p.accent} opacity="0.85" />
          <circle cx="143" cy="137" r="10" fill={p.accent} opacity="0.85" />
        </g>
      )}

      {variant === "instax" && (
        <g transform="translate(56, 86)">
          <rect x="10" y="14" width="188" height="128" rx="16" fill="#2A2624" />
          <rect x="10" y="66" width="188" height="76" rx="16" fill="#8B5E3C" />
          <circle cx="104" cy="84" r="38" fill="#1A1817" stroke="#D1D5DB" strokeWidth="5" />
          <circle cx="104" cy="84" r="18" fill="#374151" />
          <rect x="28" y="28" width="34" height="22" rx="5" fill="#F3F4F6" />
        </g>
      )}

      {variant === "keyboard" && (
        <g transform="translate(30, 108)">
          <rect x="0" y="0" width="260" height="114" rx="14" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <rect x="16" y="18" width="228" height="18" rx="4" fill="#CBD5E1" />
          <rect x="16" y="44" width="228" height="18" rx="4" fill="#94A3B8" />
          <rect x="16" y="70" width="152" height="18" rx="4" fill="#334155" />
          <rect x="176" y="70" width="68" height="18" rx="4" fill="#00B578" />
        </g>
      )}

      {variant === "handheld" && (
        <g transform="translate(26, 104)">
          <rect x="0" y="8" width="44" height="110" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="224" y="8" width="44" height="110" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="42" y="8" width="184" height="110" fill="#0F172A" />
          <rect x="52" y="18" width="164" height="90" rx="4" fill="#0EA5E9" opacity="0.28" />
          <circle cx="22" cy="40" r="8" fill="#334155" />
          <circle cx="246" cy="82" r="8" fill="#334155" />
        </g>
      )}

      <text
        x="24"
        y="334"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.6"
        fill={isDark ? "#D1D5DB" : "#374151"}
        opacity="0.7"
      >
        {p.label}
      </text>
    </svg>
  );
}
