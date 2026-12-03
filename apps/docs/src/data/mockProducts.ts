import type { CommerceTagKind, SkuOption, MarketTrendPoint } from "@he-ui/react";

export interface MockProduct {
  id: string;
  title: string;
  category: "digital" | "toy" | "camera";
  aspectRatio: string;
  artworkVariant:
    | "leica"
    | "macbook"
    | "sony"
    | "figure"
    | "instax"
    | "keyboard"
    | "airpods"
    | "handheld";
  price: number;
  originalPrice: number;
  prefixTag?: string;
  aiDealBadge?: string;
  locationBadge: string;
  tags: { kind: CommerceTagKind; label: string }[];
  seller: {
    name: string;
    credit: string;
    avatarColor: string;
  };
  wants: number;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
  retentionRate: number;
  trendPercent: number;
  history: MarketTrendPoint[];
  skus: SkuOption[];
  specs: { label: string; value: string }[];
}

export const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: "p1",
    title: "99新个人自用徕卡 D-Lux8 复古旁轴微单 箱说全快门不到600",
    category: "camera",
    aspectRatio: "3 / 4",
    artworkVariant: "leica",
    price: 8699,
    originalPrice: 11800,
    prefixTag: "直降",
    aiDealBadge: "AI 捡漏",
    locationBadge: "杭州 · 西湖同城",
    tags: [
      { kind: "condition", label: "99新箱说全" },
      { kind: "trust", label: "验货宝包邮" },
      { kind: "service", label: "顺丰保价" },
    ],
    seller: { name: "胶片阿凯", credit: "芝麻极好", avatarColor: "oklch(0.56 0.16 250)" },
    wants: 186,
    avgPrice: 9350,
    minPrice: 8400,
    maxPrice: 10600,
    retentionRate: 88,
    trendPercent: -4.2,
    history: [
      { date: "D1", price: 9650 },
      { date: "D2", price: 9520 },
      { date: "D3", price: 9480 },
      { date: "D4", price: 9300 },
      { date: "D5", price: 9150 },
      { date: "D6", price: 8900 },
      { date: "D7", price: 8699 },
    ],
    skus: [
      { id: "std", label: "单机+原电箱说全", sublabel: "快门580次 · 无磕碰", badge: "推荐" },
      { id: "kit", label: "含原厂手柄+皮套", sublabel: "加赠64G高速卡", priceDelta: 420 },
      { id: "lens", label: "带闪光灯套装", sublabel: "已出", disabled: true },
    ],
    specs: [
      { label: "成色评级", value: "99新（几乎无使用痕迹）" },
      { label: "验货保障", value: "支持闲鱼验货宝先验后付" },
      { label: "保修状态", value: "官方在保至 2027-08" },
      { label: "发货方式", value: "杭州同城面交 / 顺丰包邮" },
    ],
  },
  {
    id: "p2",
    title: "MacBook Pro 14 M4 Pro 24G+1T 深空黑 电池循环18次可小刀",
    category: "digital",
    aspectRatio: "1 / 1",
    artworkVariant: "macbook",
    price: 11299,
    originalPrice: 14999,
    prefixTag: "可小刀",
    locationBadge: "上海 · 静安",
    tags: [
      { kind: "trust", label: "验货宝" },
      { kind: "service", label: "顺丰包邮" },
    ],
    seller: { name: "独立开发小林", credit: "信用798", avatarColor: "oklch(0.62 0.17 162)" },
    wants: 342,
    avgPrice: 11650,
    minPrice: 10800,
    maxPrice: 12900,
    retentionRate: 84,
    trendPercent: -2.1,
    history: [
      { date: "D1", price: 11900 },
      { date: "D2", price: 11850 },
      { date: "D3", price: 11700 },
      { date: "D4", price: 11620 },
      { date: "D5", price: 11500 },
      { date: "D6", price: 11400 },
      { date: "D7", price: 11299 },
    ],
    skus: [
      { id: "bare", label: "裸机+原装96W快充", sublabel: "健康度100%", badge: "极速发" },
      { id: "ac", label: "含AC+延保至2028", sublabel: "带电子发票", priceDelta: 650 },
    ],
    specs: [
      { label: "处理器", value: "Apple M4 Pro 12核" },
      { label: "电池循环", value: "18次（健康度 100%）" },
      { label: "购买渠道", value: "Apple Store 国行官网" },
      { label: "交易方式", value: "仅走平台担保交易" },
    ],
  },
  {
    id: "p3",
    title: "设计师限定赛博机甲潮玩手办 仅拆盒摆柜无瑕 谷圈回血出",
    category: "toy",
    aspectRatio: "4 / 5",
    artworkVariant: "figure",
    price: 688,
    originalPrice: 990,
    aiDealBadge: "低于行情",
    locationBadge: "成都 · 锦江",
    tags: [
      { kind: "condition", label: "仅拆摆柜" },
      { kind: "promo", label: "立减302" },
    ],
    seller: { name: "白桃谷子铺", credit: "芝麻极好", avatarColor: "oklch(0.64 0.21 18)" },
    wants: 94,
    avgPrice: 790,
    minPrice: 660,
    maxPrice: 920,
    retentionRate: 91,
    trendPercent: 5.4,
    history: [
      { date: "D1", price: 730 },
      { date: "D2", price: 745 },
      { date: "D3", price: 760 },
      { date: "D4", price: 785 },
      { date: "D5", price: 810 },
      { date: "D6", price: 795 },
      { date: "D7", price: 688 },
    ],
    skus: [
      { id: "single", label: "主体+原盒+身份卡", sublabel: "防伪码未扫", badge: "孤品" },
      { id: "display", label: "带亚克力防尘灯箱", sublabel: "顺丰加固气泡柱", priceDelta: 80 },
    ],
    specs: [
      { label: "限量编号", value: "No. 0142 / 0500" },
      { label: "瑕疵说明", value: "官瑕极微，无断件无补漆" },
      { label: "打包规范", value: "加厚五层瓦楞纸箱" },
      { label: "售后约定", value: "开箱一镜到底视频凭证" },
    ],
  },
  {
    id: "p4",
    title: "Sony WH-1000XM5 铂金银 头戴降噪耳机 通勤吃灰98新",
    category: "digital",
    aspectRatio: "4 / 3",
    artworkVariant: "sony",
    price: 1299,
    originalPrice: 2299,
    locationBadge: "北京 · 朝阳",
    tags: [
      { kind: "service", label: "当天发" },
      { kind: "condition", label: "98新无划痕" },
    ],
    seller: { name: "耳机发烧友M", credit: "芝麻极好", avatarColor: "oklch(0.60 0.16 290)" },
    wants: 128,
    avgPrice: 1380,
    minPrice: 1200,
    maxPrice: 1580,
    retentionRate: 68,
    trendPercent: -1.8,
    history: [
      { date: "D1", price: 1410 },
      { date: "D2", price: 1390 },
      { date: "D3", price: 1380 },
      { date: "D4", price: 1360 },
      { date: "D5", price: 1340 },
      { date: "D6", price: 1320 },
      { date: "D7", price: 1299 },
    ],
    skus: [
      { id: "silver", label: "铂金银 · 原装收纳包", sublabel: "耳罩已酒精消毒" },
      { id: "black", label: "深夜黑", sublabel: "无现货", disabled: true },
    ],
    specs: [
      { label: "续航实测", value: "开启降噪约 29 小时" },
      { label: "配件清单", value: "收纳包 + 音频线 + Type-C线" },
      { label: "固件版本", value: "最新官方固件支持 LDAC" },
      { label: "同城支持", value: "望京SOHO 可现场试听" },
    ],
  },
  {
    id: "p5",
    title: "富士 Instax Mini Evo 双模拍立得 含2盒未拆相纸 旅游出片神器",
    category: "camera",
    aspectRatio: "3 / 4",
    artworkVariant: "instax",
    price: 1180,
    originalPrice: 1599,
    aiDealBadge: "热搜爆款",
    locationBadge: "深圳 · 南山",
    tags: [
      { kind: "condition", label: "女生自用" },
      { kind: "promo", label: "赠相纸20张" },
    ],
    seller: { name: "Yoyo爱拍照", credit: "芝麻极好", avatarColor: "oklch(0.68 0.17 55)" },
    wants: 251,
    avgPrice: 1220,
    minPrice: 1100,
    maxPrice: 1390,
    retentionRate: 86,
    trendPercent: 2.3,
    history: [
      { date: "D1", price: 1150 },
      { date: "D2", price: 1170 },
      { date: "D3", price: 1190 },
      { date: "D4", price: 1210 },
      { date: "D5", price: 1230 },
      { date: "D6", price: 1205 },
      { date: "D7", price: 1180 },
    ],
    skus: [
      { id: "brown", label: "复古棕机身 + 20张相纸", sublabel: "带贴膜与挂绳", badge: "划算" },
      { id: "case", label: "加配原装复古皮套", sublabel: "防摔保护", priceDelta: 65 },
    ],
    specs: [
      { label: "成色细节", value: "屏幕已贴钢化膜，零划痕" },
      { label: "相纸效期", value: "至 2027年11月" },
      { label: "传输功能", value: "支持手机直连打印" },
      { label: "发货时效", value: "24小时内顺丰发出" },
    ],
  },
  {
    id: "p6",
    title: "客制化铝坨坨 75% Gasket 机械键盘 阳极银配PBT热升华键帽",
    category: "digital",
    aspectRatio: "4 / 3",
    artworkVariant: "keyboard",
    price: 549,
    originalPrice: 899,
    locationBadge: "广州 · 天河",
    tags: [
      { kind: "service", label: "包邮" },
      { kind: "condition", label: "麻将音调教" },
    ],
    seller: { name: "轴体实验室", credit: "信用772", avatarColor: "oklch(0.55 0.18 230)" },
    wants: 76,
    avgPrice: 610,
    minPrice: 520,
    maxPrice: 720,
    retentionRate: 76,
    trendPercent: -3.5,
    history: [
      { date: "D1", price: 640 },
      { date: "D2", price: 630 },
      { date: "D3", price: 620 },
      { date: "D4", price: 600 },
      { date: "D5", price: 585 },
      { date: "D6", price: 560 },
      { date: "D7", price: 549 },
    ],
    skus: [
      { id: "finished", label: "成品到手即用（含轴+键帽）", sublabel: "三模无线", badge: "热销" },
      { id: "kit", label: "仅套件（不含轴帽）", sublabel: "减160元", priceDelta: -160 },
    ],
    specs: [
      { label: "外壳工艺", value: "CNC 6063 阳极氧化" },
      { label: "连接方式", value: "有线 / 2.4G / 蓝牙三模" },
      { label: "轴体配置", value: "精润线性冰淇淋轴 82颗" },
      { label: "电池容量", value: "8000mAh 超长续航" },
    ],
  },
  {
    id: "p7",
    title: "Nintendo Switch OLED 日版纯白 含塞尔达王国之泪卡带同城自提",
    category: "toy",
    aspectRatio: "1 / 1",
    artworkVariant: "handheld",
    price: 1580,
    originalPrice: 2350,
    prefixTag: "同城优惠",
    locationBadge: "南京 · 鼓楼",
    tags: [
      { kind: "trust", label: "实名认证" },
      { kind: "promo", label: "含热门卡带" },
    ],
    seller: { name: "海拉鲁老玩家", credit: "芝麻极好", avatarColor: "oklch(0.64 0.18 145)" },
    wants: 163,
    avgPrice: 1650,
    minPrice: 1480,
    maxPrice: 1850,
    retentionRate: 81,
    trendPercent: 0.8,
    history: [
      { date: "D1", price: 1660 },
      { date: "D2", price: 1640 },
      { date: "D3", price: 1650 },
      { date: "D4", price: 1620 },
      { date: "D5", price: 1610 },
      { date: "D6", price: 1595 },
      { date: "D7", price: 1580 },
    ],
    skus: [
      { id: "bundle", label: "主机全套 + 王国之泪卡带", sublabel: "摇杆零漂移", badge: "超值" },
      { id: "host", label: "仅主机全套", sublabel: "无卡带", priceDelta: -210 },
    ],
    specs: [
      { label: "屏幕状态", value: "7寸OLED完美屏无亮点" },
      { label: "摇杆检测", value: "已测零漂移" },
      { label: "配件齐全", value: "底座+HDMI+电源+握把" },
      { label: "交易方式", value: "新街口自提减30或包邮" },
    ],
  },
  {
    id: "p8",
    title: "Apple AirPods Max USB-C 午夜色 国行在保 苹果官方店购入",
    category: "digital",
    aspectRatio: "4 / 5",
    artworkVariant: "airpods",
    price: 2799,
    originalPrice: 3999,
    aiDealBadge: "AI 捡漏",
    locationBadge: "北京 · 海淀",
    tags: [
      { kind: "trust", label: "官方验" },
      { kind: "service", label: "顺丰包邮" },
    ],
    seller: { name: "Kiko同学", credit: "芝麻极好", avatarColor: "oklch(0.45 0.08 260)" },
    wants: 214,
    avgPrice: 2980,
    minPrice: 2750,
    maxPrice: 3350,
    retentionRate: 83,
    trendPercent: -2.9,
    history: [
      { date: "D1", price: 3090 },
      { date: "D2", price: 3040 },
      { date: "D3", price: 2990 },
      { date: "D4", price: 2950 },
      { date: "D5", price: 2900 },
      { date: "D6", price: 2840 },
      { date: "D7", price: 2799 },
    ],
    skus: [
      { id: "usbc", label: "USB-C 新款午夜色", sublabel: "含电子发票", badge: "官方验" },
      { id: "stand", label: "加配桌面磁吸充电座", sublabel: "铝合金", priceDelta: 110 },
    ],
    specs: [
      { label: "接口版本", value: "2024新款 USB-C" },
      { label: "序列号验真", value: "支持官方验机查验" },
      { label: "外观成色", value: "耳罩网面洁净无异味" },
      { label: "原包装", value: "原盒+智能耳机套齐全" },
    ],
  },
];
