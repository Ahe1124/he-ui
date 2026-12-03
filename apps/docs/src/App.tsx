import { useEffect, useMemo, useState } from "react";
import {
  ActionBar,
  AppShell,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  CommerceTag,
  CommerceTagGroup,
  Descriptions,
  Grid,
  Input,
  MarketTrend,
  Masonry,
  Modal,
  OrderSteps,
  Price,
  ProductCard,
  SearchBar,
  Separator,
  Skeleton,
  SkuSelector,
  SocialProof,
  Space,
  Statistic,
  Surface,
  Switch,
  Table,
  Tabs,
  TrustBadge,
  useToast,
  type TableColumn,
} from "@he-ui/react";
import {
  Camera,
  CheckCircle2,
  Flame,
  Heart,
  LayoutGrid,
  MessageCircle,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { MOCK_PRODUCTS, type MockProduct } from "./data/mockProducts";
import { ProductArtwork } from "./components/ProductArtwork";

type SkinId = "xianyu" | "dewu" | "rednote" | "enterprise";
type DensityId = "compact" | "comfortable" | "spacious";
type RadiusId = "sharp" | "balanced" | "soft";

const SKINS: { id: SkinId; name: string; dot: string }[] = [
  { id: "xianyu", name: "闲鱼曜石黄", dot: "#FFE60F" },
  { id: "dewu", name: "得物极光青", dot: "#00D6C6" },
  { id: "rednote", name: "小红书珊瑚红", dot: "#FF2442" },
  { id: "enterprise", name: "企业曜石蓝", dot: "#2563EB" },
];

interface OrderRow {
  id: string;
  item: string;
  buyer: string;
  amount: number;
  inspectStatus: "已通过" | "验货中" | "待寄出";
  credit: string;
}

const MERCHANT_ORDERS: OrderRow[] = [
  {
    id: "XY-20261203-01",
    item: "徕卡 D-Lux8 99新个人自用",
    buyer: "胶片小周",
    amount: 8699,
    inspectStatus: "已通过",
    credit: "芝麻分 785",
  },
  {
    id: "XY-20261203-02",
    item: "MacBook Pro 14 M4 Pro",
    buyer: "Frontend_Lin",
    amount: 11299,
    inspectStatus: "验货中",
    credit: "芝麻极好",
  },
  {
    id: "XY-20261203-03",
    item: "Sony WH-1000XM5 铂金银",
    buyer: "阿宅日常",
    amount: 1299,
    inspectStatus: "待寄出",
    credit: "芝麻极好",
  },
];

export function App() {
  const { push } = useToast();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [skin, setSkin] = useState<SkinId>("xianyu");
  const [density, setDensity] = useState<DensityId>("comfortable");
  const [radius, setRadius] = useState<RadiusId>("balanced");

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | "digital" | "toy" | "camera">("all");
  const [feedLayout, setFeedLayout] = useState<"waterfall" | "shelf">("waterfall");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({ p1: true });
  const [selectedProduct, setSelectedProduct] = useState<MockProduct | null>(null);
  const [selectedSku, setSelectedSku] = useState<string>("");
  const [enableProtect, setEnableProtect] = useState(true);
  const [agreeRule, setAgreeRule] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-skin", skin);
    root.setAttribute("data-density", density);
    root.setAttribute("data-radius", radius);
  }, [theme, skin, density, radius]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_PRODUCTS.filter((p) => {
      const catOk = category === "all" || p.category === category;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.locationBadge.toLowerCase().includes(q) ||
        p.tags.some((t) => t.label.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [category, query]);

  const heroProduct = MOCK_PRODUCTS[0];

  const activeSkuObj = selectedProduct?.skus.find((s) => s.id === selectedSku);
  const modalFinalPrice =
    (selectedProduct?.price ?? 0) + (activeSkuObj?.priceDelta ?? 0);

  const openDetail = (item: MockProduct) => {
    setSelectedProduct(item);
    setSelectedSku(item.skus.find((s) => !s.disabled)?.id ?? "");
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = !prev[id];
      push({
        title: next ? "已加入「我想要」" : "已取消收藏",
        description: next ? "降价或同款上新时将第一时间提醒你" : undefined,
        tone: next ? "trade" : "brand",
      });
      return { ...prev, [id]: next };
    });
  };

  const orderColumns: TableColumn<OrderRow>[] = [
    { key: "id", title: "订单号", render: (r) => <span className="he-tabular">{r.id}</span> },
    { key: "item", title: "交易宝贝", render: (r) => <strong>{r.item}</strong> },
    {
      key: "buyer",
      title: "买家信用",
      render: (r) => (
        <Space size="xs">
          <Avatar name={r.buyer} size={22} />
          <span>{r.buyer}</span>
          <Badge tone="credit">{r.credit}</Badge>
        </Space>
      ),
    },
    {
      key: "amount",
      title: "实付金额",
      align: "right",
      render: (r) => <Price value={r.amount} size="sm" tone="ink" />,
    },
    {
      key: "status",
      title: "验货履约",
      render: (r) => (
        <Badge
          tone={
            r.inspectStatus === "已通过"
              ? "trust"
              : r.inspectStatus === "验货中"
                ? "brand"
                : "neutral"
          }
        >
          {r.inspectStatus}
        </Badge>
      ),
    },
  ];

  return (
    <AppShell>
      {/* ---------------- Sticky Theme Studio Header ---------------- */}
      <AppShell.Header>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "10px 20px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <Space size="sm">
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "var(--he-radius-lg)",
                backgroundColor: "var(--he-brand)",
                color: "var(--he-brand-foreground)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: 16,
                letterSpacing: "-0.04em",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            >
              He
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <strong style={{ fontSize: 15 }}>He UI</strong>
                <Badge tone="brand">v0.1 · 电商规范级</Badge>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--he-text-3)" }}>
                HeroUI v3 × Arco Design × 闲鱼社区电商设计体系
              </div>
            </div>
          </Space>

          {/* Live Theme Studio Controls */}
          <Space size="sm" wrap>
            <div
              style={{
                display: "inline-flex",
                gap: 4,
                padding: 3,
                borderRadius: "var(--he-radius-pill)",
                backgroundColor: "var(--he-fill-1)",
                border: "1px solid var(--he-border-1)",
              }}
            >
              {SKINS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSkin(s.id)}
                  style={{
                    border: "none",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 10px",
                    borderRadius: "9999px",
                    fontSize: 12,
                    fontWeight: skin === s.id ? 600 : 500,
                    backgroundColor: skin === s.id ? "var(--he-surface-1)" : "transparent",
                    color: skin === s.id ? "var(--he-text-1)" : "var(--he-text-2)",
                    boxShadow: skin === s.id ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "9999px",
                      backgroundColor: s.dot,
                      border: "1px solid rgba(0,0,0,0.12)",
                    }}
                  />
                  {s.name}
                </button>
              ))}
            </div>

            <ButtonGroup>
              {(
                [
                  ["compact", "紧凑"],
                  ["comfortable", "舒适"],
                  ["spacious", "宽敞"],
                ] as const
              ).map(([id, label]) => (
                <Button
                  key={id}
                  size="sm"
                  variant={density === id ? "ink" : "secondary"}
                  onPress={() => setDensity(id)}
                >
                  {label}
                </Button>
              ))}
            </ButtonGroup>

            <ButtonGroup>
              {(
                [
                  ["sharp", "锐角"],
                  ["balanced", "精密"],
                  ["soft", "圆润"],
                ] as const
              ).map(([id, label]) => (
                <Button
                  key={id}
                  size="sm"
                  variant={radius === id ? "ink" : "secondary"}
                  onPress={() => setRadius(id)}
                >
                  {label}
                </Button>
              ))}
            </ButtonGroup>

            <Button
              size="sm"
              isIconOnly
              variant="secondary"
              shape="pill"
              aria-label="切换明暗主题"
              onPress={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            >
              {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
            </Button>
          </Space>
        </div>
      </AppShell.Header>

      <AppShell.Content>
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "28px 20px 64px",
            display: "flex",
            flexDirection: "column",
            gap: 44,
          }}
        >
          {/* ---------------- Hero Stage ---------------- */}
          <section
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Space size="xs" wrap>
                <CommerceTag kind="ai" icon={<Sparkles size={11} />}>
                  Tailwind v4 CSS-First · OKLCH
                </CommerceTag>
                <CommerceTag kind="trust" icon={<ShieldCheck size={11} />}>
                  React 19 + React Aria 无障碍内核
                </CommerceTag>
              </Space>

              <h1
                style={{
                  margin: 0,
                  fontSize: "clamp(28px, 4vw, 44px)",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: "-0.03em",
                }}
              >
                把<span style={{ background: "linear-gradient(transparent 58%, var(--he-brand) 58%)" }}>闲鱼烟火气</span>与
                <br />
                大厂精密秩序放进同一套组件库
              </h1>

              <p style={{ margin: 0, fontSize: 15, color: "var(--he-text-2)", lineHeight: 1.65 }}>
                <strong>He UI</strong> 融合 <strong>HeroUI v3</strong> 的零运行时 OKLCH 色彩与丝滑触感、
                <strong>Arco Design</strong> 的四级中性色秩序与企业级格局，以及国内电商严苛的{" "}
                <strong>70% ¥ 价格比例、标签防牛皮癣收敛、验货宝信用背书与 AI 行情雷达</strong>。
              </p>

              <Space size="sm" wrap>
                <Button
                  variant="brand"
                  size="lg"
                  shape="pill"
                  startContent={<Flame size={16} />}
                  onPress={() =>
                    document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  体验瀑布流商品演练场
                </Button>
                <Button
                  variant="ink"
                  size="lg"
                  shape="pill"
                  onPress={() => openDetail(heroProduct)}
                >
                  打开交易详情弹窗 Demo
                </Button>
              </Space>
            </div>

            {/* Live Hero Specimen */}
            <Surface level={1} bordered style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <TrustBadge type="credit" label="芝麻信用" score="极好 · 792" />
                <SocialProof text="186人想要 · 刚刚有人浏览" />
              </div>

              <MarketTrend
                currentPrice={heroProduct.price}
                avgPrice={heroProduct.avgPrice}
                minPrice={heroProduct.minPrice}
                maxPrice={heroProduct.maxPrice}
                retentionRate={heroProduct.retentionRate}
                trendPercent={heroProduct.trendPercent}
                history={heroProduct.history}
              />

              <ActionBar
                actions={[
                  {
                    key: "want",
                    icon: <Heart size={16} fill={likedIds.p1 ? "currentColor" : "none"} />,
                    label: "想要",
                    count: 186 + (likedIds.p1 ? 1 : 0),
                    active: Boolean(likedIds.p1),
                    onClick: () => toggleLike("p1"),
                  },
                  {
                    key: "chat",
                    icon: <MessageCircle size={16} />,
                    label: "聊一聊",
                    onClick: () =>
                      push({
                        title: "已向卖家「胶片阿凯」发起会话",
                        description: "附带商品卡片与 AI 行情参考价",
                        tone: "brand",
                      }),
                  },
                ]}
                secondaryCta={{
                  label: "我想要",
                  onClick: () => openDetail(heroProduct),
                }}
                primaryCta={{
                  label: "立即拍下 ¥8,699",
                  onClick: () =>
                    push({
                      title: "已创建担保交易订单",
                      description: "资金将由平台托管，验货宝查验无误后放款",
                      tone: "trust",
                    }),
                }}
              />
            </Surface>
          </section>

          {/* ---------------- Section 1: Three-Origin Architecture ---------------- */}
          <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>三源融合设计体系</h2>
              <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--he-text-3)" }}>
                不是简单换皮，而是从 Token 底层、布局格局到转化心理学组件的完整规范化重构
              </p>
            </div>
            <Grid minColWidth="280px" gap={16}>
              <Card interactive>
                <Card.Header>
                  <Badge tone="brand">01 · HeroUI v3 基因</Badge>
                  <Card.Title>Tailwind v4 + OKLCH + React Aria</Card.Title>
                  <Card.Description>
                    CSS-first 令牌引擎与 color-mix(in oklab) 自动推导 Hover/Soft 状态，零 Provider，深色模式采用 1px 玻璃高光。
                  </Card.Description>
                </Card.Header>
              </Card>
              <Card interactive>
                <Card.Header>
                  <Badge tone="credit">02 · Arco Design 秩序</Badge>
                  <Card.Title>四级中性色阶 + 商家中后台格局</Card.Title>
                  <Card.Description>
                    严格的 text-1..4 与 surface-1..3 层级，内置 AppShell、Grid、Statistic、Descriptions 与三档全局密度切换。
                  </Card.Description>
                </Card.Header>
              </Card>
              <Card interactive>
                <Card.Header>
                  <Badge tone="trade">03 · 闲鱼国内电商规范</Badge>
                  <Card.Title>高转化价格、防牛皮癣标签与 AI 行情</Card.Title>
                  <Card.Description>
                    70% ¥ 符号占比、CommerceTagGroup 默认 max=2 收敛、芝麻信用/验货宝背书、非标瀑布流与底部 ActionBar。
                  </Card.Description>
                </Card.Header>
              </Card>
            </Grid>
          </section>

          {/* ---------------- Section 2: Interactive Xianyu Waterfall Playground ---------------- */}
          <section id="playground" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>
                  闲鱼社区瀑布流实战演练场
                </h2>
                <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--he-text-3)" }}>
                  点击任意宝贝卡片可打开完整交互详情（含 SKU 成色切换、AI 行情雷达、验货宝履约进度与下单反馈）
                </p>
              </div>
              <ButtonGroup>
                <Button
                  size="sm"
                  variant={feedLayout === "waterfall" ? "ink" : "secondary"}
                  startContent={<LayoutGrid size={14} />}
                  onPress={() => setFeedLayout("waterfall")}
                >
                  非标瀑布流
                </Button>
                <Button
                  size="sm"
                  variant={feedLayout === "shelf" ? "ink" : "secondary"}
                  onPress={() => setFeedLayout("shelf")}
                >
                  横排货架流
                </Button>
              </ButtonGroup>
            </div>

            <SearchBar
              value={query}
              onChange={setQuery}
              onSearch={(v) =>
                push({
                  title: v ? `正在检索「${v}」相关宝贝` : "已展示全部推荐闲置",
                  tone: "brand",
                })
              }
              leadingIcon={<Search size={16} color="var(--he-text-3)" />}
              aiAction={
                <Button
                  size="sm"
                  variant="ghost"
                  shape="pill"
                  isIconOnly
                  aria-label="拍照识图找同款"
                  onPress={() =>
                    push({
                      title: "AI 识图搜同款已就绪",
                      description: "支持上传闲置实拍图自动匹配 AI 行情均价",
                      tone: "trust",
                    })
                  }
                >
                  <Camera size={16} />
                </Button>
              }
              hotKeywords={["徕卡", "验货宝", "99新", "谷圈", "包邮"]}
            />

            <Tabs
              selectedKey={category}
              onSelectionChange={(k) => setCategory(k as typeof category)}
            >
              <Tabs.List variant="pill">
                <Tabs.Tab id="all">全部捡漏 ({MOCK_PRODUCTS.length})</Tabs.Tab>
                <Tabs.Tab id="digital">数码极客</Tabs.Tab>
                <Tabs.Tab id="camera">影像摄影</Tabs.Tab>
                <Tabs.Tab id="toy">潮玩谷圈</Tabs.Tab>
              </Tabs.List>
            </Tabs>

            {feedLayout === "waterfall" ? (
              <Masonry cols={2} colsMd={3} colsLg={4} gap={14}>
                {filteredProducts.map((item) => (
                  <ProductCard key={item.id} layout="waterfall" onPress={() => openDetail(item)}>
                    <ProductCard.Media
                      aspectRatio={item.aspectRatio}
                      topLeftBadge={
                        item.aiDealBadge ? (
                          <CommerceTag kind="ai" icon={<Sparkles size={10} />}>
                            {item.aiDealBadge}
                          </CommerceTag>
                        ) : undefined
                      }
                      topRightSlot={
                        <button
                          type="button"
                          aria-label="收藏宝贝"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(item.id);
                          }}
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: "9999px",
                            border: "none",
                            background: "rgba(18,20,26,0.52)",
                            color: likedIds[item.id] ? "#FF4D4F" : "#fff",
                            backdropFilter: "blur(6px)",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <Heart
                            size={14}
                            fill={likedIds[item.id] ? "currentColor" : "none"}
                          />
                        </button>
                      }
                      bottomLeftBadge={item.locationBadge}
                    >
                      <ProductArtwork variant={item.artworkVariant} />
                    </ProductCard.Media>

                    <ProductCard.Body>
                      <ProductCard.Title>{item.title}</ProductCard.Title>
                      <ProductCard.Tags>
                        <CommerceTagGroup max={2}>
                          {item.tags.map((t, idx) => (
                            <CommerceTag key={idx} kind={t.kind}>
                              {t.label}
                            </CommerceTag>
                          ))}
                        </CommerceTagGroup>
                      </ProductCard.Tags>
                      <ProductCard.PriceRow>
                        <Price
                          value={item.price}
                          originalPrice={item.originalPrice}
                          prefixTag={item.prefixTag}
                          size="md"
                        />
                      </ProductCard.PriceRow>
                      <ProductCard.Seller
                        name={item.seller.name}
                        avatarColor={item.seller.avatarColor}
                        creditLabel={item.seller.credit}
                        rightText={`${item.wants + (likedIds[item.id] ? 1 : 0)}人想要`}
                      />
                    </ProductCard.Body>
                  </ProductCard>
                ))}
              </Masonry>
            ) : (
              <Grid minColWidth="380px" gap={14}>
                {filteredProducts.map((item) => (
                  <ProductCard key={item.id} layout="shelf" onPress={() => openDetail(item)}>
                    <ProductCard.Media aspectRatio="1 / 1" bottomLeftBadge={item.locationBadge}>
                      <ProductArtwork variant={item.artworkVariant} />
                    </ProductCard.Media>
                    <ProductCard.Body>
                      <ProductCard.Title>{item.title}</ProductCard.Title>
                      <ProductCard.Tags>
                        <CommerceTagGroup max={2}>
                          {item.tags.map((t, idx) => (
                            <CommerceTag key={idx} kind={t.kind}>
                              {t.label}
                            </CommerceTag>
                          ))}
                        </CommerceTagGroup>
                      </ProductCard.Tags>
                      <ProductCard.PriceRow>
                        <Price
                          value={item.price}
                          originalPrice={item.originalPrice}
                          showSaved
                          size="md"
                        />
                      </ProductCard.PriceRow>
                      <ProductCard.Seller
                        name={item.seller.name}
                        avatarColor={item.seller.avatarColor}
                        creditLabel={item.seller.credit}
                        rightText={`${item.wants}人想要`}
                      />
                    </ProductCard.Body>
                  </ProductCard>
                ))}
              </Grid>
            )}
          </section>

          {/* ---------------- Section 3: Commerce Component Standards ---------------- */}
          <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>电商规范级核心组件图鉴</h2>
              <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--he-text-3)" }}>
                严格遵循 70% ¥ 符号占比、Tag 最多暴露 2 项防视觉污染、芝麻信用/验货宝与交易进度条规范
              </p>
            </div>

            <Grid minColWidth="320px" gap={16}>
              <Card>
                <Card.Header>
                  <Card.Title>Price 价格层级规范</Card.Title>
                  <Card.Description>等宽数字 · 70% 货币符号 · 小数弱化 · 省钱对比</Card.Description>
                </Card.Header>
                <Card.Content>
                  <Price value={4299.5} originalPrice={5699} prefixTag="券后价" showSaved size="xl" />
                  <Price value={1299} originalPrice={2299} prefixTag="可小刀" size="lg" />
                  <Space size="md" wrap>
                    <Price value={688} originalPrice={990} size="md" tone="ink" />
                    <Price value={99.9} size="sm" tone="brand" hideZeroDecimals={false} />
                  </Space>
                </Card.Content>
              </Card>

              <Card>
                <Card.Header>
                  <Card.Title>CommerceTag 收敛标签 & 信任背书</Card.Title>
                  <Card.Description>5 类标准语义色 + TrustBadge 信用体系</Card.Description>
                </Card.Header>
                <Card.Content>
                  <Space size="xs" wrap>
                    <CommerceTag kind="promo">满300减50</CommerceTag>
                    <CommerceTag kind="service">顺丰包邮</CommerceTag>
                    <CommerceTag kind="trust">验货宝</CommerceTag>
                    <CommerceTag kind="condition">99新自用</CommerceTag>
                    <CommerceTag kind="ai">AI建议捡漏</CommerceTag>
                  </Space>
                  <Separator />
                  <Space size="xs" wrap>
                    <TrustBadge type="credit" label="芝麻信用" score="极好" />
                    <TrustBadge type="verified" label="官方验机通过" />
                    <TrustBadge type="official" label="品牌直营" />
                    <TrustBadge type="local" label="同城当面验" />
                  </Space>
                </Card.Content>
              </Card>

              <Card>
                <Card.Header>
                  <Card.Title>OrderSteps 验货宝履约进度</Card.Title>
                  <Card.Description>资金平台担保 · 专业质检出报告后放款</Card.Description>
                </Card.Header>
                <Card.Content>
                  <OrderSteps
                    steps={[
                      { title: "买家下单", desc: "资金托管", time: "10:15", status: "done" },
                      { title: "卖家寄出", desc: "顺丰揽收", time: "14:20", status: "done" },
                      { title: "中心验货", desc: "32项检测中", time: "进行中", status: "current" },
                      { title: "确认收货", desc: "自动打款", status: "pending" },
                    ]}
                  />
                </Card.Content>
              </Card>
            </Grid>
          </section>

          {/* ---------------- Section 4: Merchant Workbench (Arco Fusion) ---------------- */}
          <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>
                商家端中后台工作台（Arco 格局融合）
              </h2>
              <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "var(--he-text-3)" }}>
                切换顶部「紧凑 / 舒适 / 宽敞」密度，即时观察 Statistic、Table、Descriptions 与表单控件间距变化
              </p>
            </div>

            <Grid minColWidth="220px" gap={14}>
              <Card>
                <Statistic label="今日成交 GMV" value="128,450" prefix="¥" delta="+18.4%" deltaType="up" />
              </Card>
              <Card>
                <Statistic label="验货宝通过率" value="98.6" suffix="%" delta="+1.2%" deltaType="up" />
              </Card>
              <Card>
                <Statistic label="平均响应时长" value="1.8" suffix="分钟" delta="-24%" deltaType="up" />
              </Card>
              <Card>
                <Statistic label="待发货订单" value="14" suffix="笔" delta="2笔加急" deltaType="down" />
              </Card>
            </Grid>

            <Grid minColWidth="360px" gap={16}>
              <Table columns={orderColumns} data={MERCHANT_ORDERS} rowKey={(r) => r.id} />

              <Card>
                <Card.Header>
                  <Card.Title>基础交互原语与发布设置</Card.Title>
                  <Card.Description>React Aria 无障碍焦点管理与即时状态反馈</Card.Description>
                </Card.Header>
                <Card.Content>
                  <Input
                    label="一口价设置"
                    prefix="¥"
                    suffix="元"
                    defaultValue="8699"
                    description="低于近7日均价 ¥9,350，将自动获得「AI 捡漏」流量加权"
                  />
                  <Space size="lg" wrap>
                    <Switch isSelected={enableProtect} onChange={setEnableProtect}>
                      开启「闲鱼验货宝」担保
                    </Switch>
                    <Checkbox isSelected={agreeRule} onChange={setAgreeRule}>
                      支持 7 天无理由退换（仅未拆封）
                    </Checkbox>
                  </Space>
                  <Space size="sm" wrap>
                    <AvatarGroup>
                      <Avatar name="阿凯" />
                      <Avatar name="小林" />
                      <Avatar name="Yoyo" />
                      <Avatar name="Momo" />
                    </AvatarGroup>
                    <Skeleton width={120} height={18} />
                    <Button variant="brand" size="sm" startContent={<CheckCircle2 size={14} />} onPress={() => push({ title: "商品规则已保存", tone: "trust" })}>
                      保存发布设置
                    </Button>
                  </Space>
                </Card.Content>
              </Card>
            </Grid>
          </section>

          {/* ---------------- Section 5: Live OKLCH Token Palette ---------------- */}
          <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>
              OKLCH 语义令牌实时色板（随皮肤与明暗模式动态响应）
            </h2>
            <Grid minColWidth="150px" gap={12}>
              {[
                { name: "Brand 品牌主色", bg: "var(--he-brand)", fg: "var(--he-brand-foreground)" },
                { name: "Ink 曜石转化", bg: "var(--he-ink)", fg: "var(--he-ink-foreground)" },
                { name: "Trade 价格红", bg: "var(--he-trade)", fg: "var(--he-trade-foreground)" },
                { name: "Trust 验货绿", bg: "var(--he-trust)", fg: "var(--he-trust-foreground)" },
                { name: "Credit 信用蓝", bg: "var(--he-credit)", fg: "var(--he-credit-foreground)" },
                { name: "Surface 2 阶梯", bg: "var(--he-surface-2)", fg: "var(--he-text-1)" },
              ].map((sw) => (
                <div
                  key={sw.name}
                  style={{
                    padding: 14,
                    borderRadius: "var(--he-radius-lg)",
                    backgroundColor: sw.bg,
                    color: sw.fg,
                    border: "1px solid var(--he-border-1)",
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  {sw.name}
                </div>
              ))}
            </Grid>
          </section>
        </div>
      </AppShell.Content>

      {/* ---------------- Interactive Product Detail & Trade Modal ---------------- */}
      <Modal
        isOpen={Boolean(selectedProduct)}
        onOpenChange={(open) => {
          if (!open) setSelectedProduct(null);
        }}
        size="lg"
      >
        {selectedProduct && (
          <>
            <Modal.Header
              title={selectedProduct.title}
              subtitle={
                <Space size="sm" wrap>
                  <TrustBadge type="credit" label="卖家信用" score={selectedProduct.seller.credit} />
                  <span>{selectedProduct.locationBadge}</span>
                </Space>
              }
              onClose={() => setSelectedProduct(null)}
            />
            <Modal.Body>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: 20,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div
                    style={{
                      borderRadius: "var(--he-radius-xl)",
                      overflow: "hidden",
                      border: "1px solid var(--he-border-1)",
                      aspectRatio: "1 / 1",
                    }}
                  >
                    <ProductArtwork variant={selectedProduct.artworkVariant} />
                  </div>
                  <Descriptions items={selectedProduct.specs} cols={2} />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <Price
                    value={modalFinalPrice}
                    originalPrice={selectedProduct.originalPrice}
                    prefixTag={selectedProduct.prefixTag}
                    showSaved
                    size="xl"
                  />

                  <SkuSelector
                    options={selectedProduct.skus}
                    value={selectedSku}
                    onChange={setSelectedSku}
                  />

                  <MarketTrend
                    currentPrice={modalFinalPrice}
                    avgPrice={selectedProduct.avgPrice}
                    minPrice={selectedProduct.minPrice}
                    maxPrice={selectedProduct.maxPrice}
                    retentionRate={selectedProduct.retentionRate}
                    trendPercent={selectedProduct.trendPercent}
                    history={selectedProduct.history}
                  />

                  <OrderSteps
                    steps={[
                      { title: "拍下托管", status: "current" },
                      { title: "顺丰寄出", status: "pending" },
                      { title: "验货出具报告", status: "pending" },
                      { title: "收货放款", status: "pending" },
                    ]}
                  />
                </div>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <ActionBar
                style={{ width: "100%", border: "none", padding: 0, boxShadow: "none", background: "transparent" }}
                actions={[
                  {
                    key: "want",
                    icon: (
                      <Heart
                        size={16}
                        fill={likedIds[selectedProduct.id] ? "currentColor" : "none"}
                      />
                    ),
                    label: "想要",
                    count: selectedProduct.wants + (likedIds[selectedProduct.id] ? 1 : 0),
                    active: Boolean(likedIds[selectedProduct.id]),
                    onClick: () => toggleLike(selectedProduct.id),
                  },
                  {
                    key: "chat",
                    icon: <MessageCircle size={16} />,
                    label: "小刀聊聊",
                    onClick: () =>
                      push({
                        title: `已向 ${selectedProduct.seller.name} 发送议价卡片`,
                        description: "建议礼貌砍价，AI 推荐心理价位已附带",
                        tone: "brand",
                      }),
                  },
                ]}
                secondaryCta={{
                  label: "加入收藏",
                  onClick: () => toggleLike(selectedProduct.id),
                }}
                primaryCta={{
                  label: `立即拍下 ¥${modalFinalPrice.toLocaleString("zh-CN")}`,
                  onClick: () => {
                    push({
                      title: "下单成功（演示模式）",
                      description: `${selectedProduct.title.slice(0, 18)}... · 实付 ¥${modalFinalPrice}`,
                      tone: "trust",
                    });
                    setSelectedProduct(null);
                  },
                }}
              />
            </Modal.Footer>
          </>
        )}
      </Modal>
    </AppShell>
  );
}
