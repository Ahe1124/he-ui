# He UI (`he-ui`)

> 融合 **HeroUI v3**、**Arco Design** 与 **闲鱼（Xianyu）国内社区电商设计语言** 的新一代电商规范级 React UI 组件库。

---

## 三源融合架构（Three-Origin Architecture）

| 设计维度 | 汲取自 **HeroUI v3** | 汲取自 **Arco Design** | 融合 **闲鱼 / 国内电商规范** | **He UI 最终形态** |
| :--- | :--- | :--- | :--- | :--- |
| **样式引擎** | Tailwind v4 CSS-first (`@theme inline`) + OKLCH + `color-mix()` | 四级中性色阶与清晰语义层级 | 高辨识度品牌黄 + 交易转化红 + 信用体系色 | **零运行时 OKLCH 引擎**，内置 4 套电商皮肤与深浅双模 |
| **无障碍与交互** | React 19 + React Aria Components + 零 `<Provider>` 包裹 + 流体动效曲线 | 稳定的表单/数据表格工程规范 | 捡漏级实时交互反馈、非标瀑布流适配 | **React 19 复合组件 + 零运行时 CSS 动效** |
| **空间格局** | 4 层表面材质 (`surface` / `overlay`) + 深色 1px 玻璃高光 | `AppShell`、`Grid`、`Space`、`Statistic`、`Descriptions`、`Table` | 双列非标瀑布流、底栏转换 `ActionBar` | **导购前台 + 商家后台** 一套库全覆盖 |
| **电商业务规范** | `DESIGN.md` + `llms.txt` AI 原生规范 | 严谨信息密度控制（3 档密度） | 70% `¥` 价格字号比、标签收敛（防视觉牛皮癣）、芝麻信用/验货宝、AI 行情雷达 | **开箱即用的电商级专属组件矩阵** |

---

## Monorepo 结构

- `packages/styles` (`@he-ui/styles`): Tailwind CSS v4 `@theme inline` 令牌、OKLCH 动态衍生色系、4 套电商皮肤与 BEM 语义组件样式（可脱离 React 独立使用）。
- `packages/react` (`@he-ui/react`): React 19 + React Aria Components 无障碍组件库，Tree-shakable ESM/CJS 输出。
- `apps/docs` (`@he-ui/docs`): 交互式设计系统官网、主题实验室（实时切换皮肤/明暗/密度/圆角）与闲鱼社区瀑布流实战演练场。
- `DESIGN.md` & `llms.txt`: AI 编码助手友好的完整设计规范与组件索引。

---

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 引入样式与组件

```css
/* app.css */
@import "tailwindcss";
@import "@he-ui/styles";
```

```tsx
import {
  ProductCard,
  Price,
  CommerceTagGroup,
  CommerceTag,
  TrustBadge,
  MarketTrend,
  ActionBar,
} from "@he-ui/react";
```

### 3. 三轴可编程主题（通过 HTML 属性零开销切换）

```html
<html
  data-theme="light"
  data-skin="xianyu"
  data-density="comfortable"
  data-radius="balanced"
>
```

- **`data-theme`**: `light` | `dark`
- **`data-skin`**: `xianyu`（闲鱼曜石黄）| `dewu`（得物极光青）| `rednote`（小红书珊瑚红）| `enterprise`（企业曜石蓝）
- **`data-density`**: `compact`（中后台紧凑 32px）| `comfortable`（默认黄金 36px）| `spacious`（导购宽敞 42px）
- **`data-radius`**: `sharp`（极客锐角）| `balanced`（精密微圆角）| `soft`（闲鱼亲和大圆角）

---

## 组件清单

- **电商核心规范**：`Price`、`CommerceTag` / `CommerceTagGroup`、`TrustBadge`、`SocialProof`、`ProductCard`、`ActionBar`、`SkuSelector`、`MarketTrend`（AI 行情雷达）、`OrderSteps`
- **格局与布局**：`AppShell`、`Grid`、`Space`、`Masonry`（瀑布流）、`Surface`、`Card`、`Separator`
- **表单与导航**：`Button`、`ButtonGroup`、`Input`、`SearchBar`、`Switch`、`Checkbox`、`Tabs`
- **数据展示与反馈**：`Statistic`、`Descriptions`、`Table`、`Modal`、`Toast`、`Badge`、`Avatar` / `AvatarGroup`、`Skeleton`

---

## 本地开发与构建

```bash
# 启动交互式设计系统官网与组件演练场
pnpm dev

# 构建组件库 (@he-ui/react)
pnpm build:lib

# 类型检查与文档构建
pnpm typecheck
pnpm build:docs
```
