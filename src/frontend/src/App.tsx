import {
  AlertCircle,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart2,
  Bell,
  Bookmark,
  Bot,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Flag,
  Heart,
  Info,
  LayoutDashboard,
  MessageCircle,
  Reply,
  Rss,
  Search,
  Send,
  Settings,
  Share2,
  ShieldCheck,
  Sparkles,
  Tag,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Brush,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ─── Seeded pseudo-random ────────────────────────────────────────────────────
let seed = 42;
function rand(): number {
  seed = (seed * 1664525 + 1013904223) & 0xffffffff;
  return (seed >>> 0) / 0xffffffff;
}
function randRange(min: number, max: number) {
  return min + rand() * (max - min);
}
function randInt(min: number, max: number) {
  return Math.floor(randRange(min, max + 1));
}

// ─── BRANDS ─────────────────────────────────────────────────────────────────
const BRANDS = [
  { id: 1, name: "BrandX", color: "#3abc88", isOwn: true },
  { id: 2, name: "Rival A", color: "#5579d8", isOwn: false },
  { id: 3, name: "Rival B", color: "#e8a020", isOwn: false },
  { id: 4, name: "Rival C", color: "#d4537e", isOwn: false },
];

// ─── SENTIMENT_HISTORY ───────────────────────────────────────────────────────
const SENTIMENT_HISTORY = Array.from({ length: 90 }, (_, i) => {
  const t = i / 89;
  const bx = 72 + t * 9 + (rand() - 0.5) * 4;
  const ra = 68 + (rand() - 0.5) * 6;
  const rb = 65 + (rand() - 0.5) * 7;
  const rc = 74 - t * 11 + (rand() - 0.5) * 4;
  return {
    day: i + 1,
    brandx: +bx.toFixed(1),
    rivalA: +ra.toFixed(1),
    rivalB: +rb.toFixed(1),
    rivalC: +rc.toFixed(1),
  };
});

// ─── PRICES ─────────────────────────────────────────────────────────────────
export const PRICES = Array.from({ length: 90 }, (_, i) => {
  const t = i / 89;
  return {
    day: i + 1,
    date: new Date(2026, 0, i + 1).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    brandx: +(49.99 + (rand() - 0.5) * 2).toFixed(2),
    rivalA: +(44.99 + (rand() - 0.5) * 4).toFixed(2),
    rivalB: +(35 + rand() * 20).toFixed(2),
    rivalC: +(52 - t * 14 + (rand() - 0.5) * 3).toFixed(2),
  };
});

// ─── MENTIONS ────────────────────────────────────────────────────────────────
const PLATFORMS = ["Twitter", "Instagram", "Reddit", "TikTok", "News"] as const;
type Platform = (typeof PLATFORMS)[number];
const SENTIMENTS = ["Positive", "Negative", "Neutral"] as const;
type Sentiment = (typeof SENTIMENTS)[number];

const MENTION_TEXTS = [
  {
    text: "Just switched to @BrandX and honestly the quality is unmatched. #BrandX #impressed",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@BrandX customer support resolved my issue in under 10 minutes! Amazing service. #BrandX",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "Comparing @BrandX vs @RivalA — BrandX edges out on features and price. Worth every penny!",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "The new @BrandX update is so smooth, way better than @RivalB #BrandX",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "Disappointed in @BrandX delivery times lately. Order is 3 days overdue. #fail",
    sentiment: "Negative" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@BrandX pricing has gone up again — really pushing loyal customers away #overpriced",
    sentiment: "Negative" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@RivalA just launched their new lineup and it looks incredible. #innovation",
    sentiment: "Positive" as Sentiment,
    isOwn: false,
    brand: "Rival A",
  },
  {
    text: "Impressed with @RivalA quality — finally a worthy competitor! #tech",
    sentiment: "Positive" as Sentiment,
    isOwn: false,
    brand: "Rival A",
  },
  {
    text: "@RivalA had the worst customer service experience. Never again. #badservice",
    sentiment: "Negative" as Sentiment,
    isOwn: false,
    brand: "Rival A",
  },
  {
    text: "@RivalB is having a flash sale this weekend — worth checking out! #deals",
    sentiment: "Neutral" as Sentiment,
    isOwn: false,
    brand: "Rival B",
  },
  {
    text: "@RivalB pricing is so inconsistent — went up $10 in one week. #confused",
    sentiment: "Negative" as Sentiment,
    isOwn: false,
    brand: "Rival B",
  },
  {
    text: "Just tried @RivalC and I'm honestly shocked how far they've fallen. #disappointed",
    sentiment: "Negative" as Sentiment,
    isOwn: false,
    brand: "Rival C",
  },
  {
    text: "@RivalC recall situation is getting worse. Avoid for now. #crisiswatch",
    sentiment: "Negative" as Sentiment,
    isOwn: false,
    brand: "Rival C",
  },
  {
    text: "Market leaders seem to be @BrandX and @RivalA this quarter. Interesting dynamics. #brandwatch",
    sentiment: "Neutral" as Sentiment,
    isOwn: false,
    brand: "BrandX",
  },
  {
    text: "Honest review: @BrandX has the best value in the category right now. #value",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "Love how @BrandX keeps improving their features. The latest update is 🔥 #BrandX",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "Customer service from @BrandX was incredibly helpful today. Thanks! #BrandX",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "My @BrandX order arrived damaged. Support ticket #5872 still unresolved after 4 days.",
    sentiment: "Negative" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@RivalA dropped their price by 15% — is @BrandX going to respond? #competitive",
    sentiment: "Neutral" as Sentiment,
    isOwn: false,
    brand: "Rival A",
  },
  {
    text: "Tried @RivalB for a month, switching back to @BrandX. Quality difference is massive.",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@BrandX innovative approach to #sustainability is refreshing. More brands should follow!",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "The @RivalC controversy is definitely impacting their sentiment scores this week. #brandcrisis",
    sentiment: "Negative" as Sentiment,
    isOwn: false,
    brand: "Rival C",
  },
  {
    text: "Been loyal to @BrandX for 3 years — they keep earning it. #loyal #BrandX",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@BrandX and @RivalA are basically neck and neck on features now. Time for a deeper review.",
    sentiment: "Neutral" as Sentiment,
    isOwn: false,
    brand: "BrandX",
  },
  {
    text: "Incredible support experience with @BrandX today. Fixed my issue in minutes! #grateful",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@BrandX just announced a price drop on their premium tier! Great news for consumers 🎉",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@RivalB's new campaign seems desperate. @BrandX is clearly leading the category.",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "Not happy with @BrandX recent quality control. Found defects in my last 2 orders.",
    sentiment: "Negative" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
  {
    text: "@RivalA pricing strategy is aggressive this Q2. Keeping an eye on @BrandX response.",
    sentiment: "Neutral" as Sentiment,
    isOwn: false,
    brand: "Rival A",
  },
  {
    text: "The @BrandX reliability is second to none in this space. Always consistent! #quality",
    sentiment: "Positive" as Sentiment,
    isOwn: true,
    brand: "BrandX",
  },
];

const HANDLES_BY_PLATFORM: Record<Platform, string[]> = {
  Twitter: [
    "techreviewer_",
    "brandwatch_ai",
    "consumer_insights",
    "markettrend_x",
    "sarah_buys_stuff",
    "mikejohnson_tx",
    "digital_nomad99",
    "shopwatcher_pro",
  ],
  Instagram: [
    "lifestyle_maya",
    "review_hub_ig",
    "daily_shopper_",
    "trendbuster_ig",
    "fashion_fwd_22",
    "beauty_and_tech",
  ],
  Reddit: [
    "u/honest_shopper",
    "u/product_wars",
    "u/frugal_techie",
    "u/brandanalyst",
  ],
  TikTok: [
    "@unboxing_queen",
    "@techtok_daily",
    "@reviewking_tt",
    "@trendspot_tk",
  ],
  News: [
    "TechCrunch",
    "Bloomberg",
    "CNBC Markets",
    "Business Insider",
    "Forbes Tech",
  ],
};

const NAMES: Record<Platform, string[]> = {
  Twitter: [
    "Tech Reviewer",
    "Brand Watch AI",
    "Consumer Insights",
    "Market Trends X",
    "Sarah K.",
    "Mike Johnson",
    "Digital Nomad",
    "Shop Watcher",
  ],
  Instagram: [
    "Maya Lifestyle",
    "Review Hub",
    "Daily Shopper",
    "Trend Buster",
    "Fashion Fwd",
    "Beauty & Tech",
  ],
  Reddit: ["Honest Shopper", "Product Wars", "Frugal Techie", "Brand Analyst"],
  TikTok: ["Unboxing Queen", "TechTok Daily", "Review King", "Trend Spot"],
  News: [
    "TechCrunch",
    "Bloomberg Markets",
    "CNBC",
    "Business Insider",
    "Forbes",
  ],
};

const MENTIONS = MENTION_TEXTS.map((m, i) => {
  const platform = PLATFORMS[i % PLATFORMS.length];
  const handles = HANDLES_BY_PLATFORM[platform];
  const names = NAMES[platform];
  const hIdx = i % handles.length;
  return {
    id: i + 1,
    platform,
    handle: handles[hIdx],
    displayName: names[hIdx],
    followerCount: randInt(1000, 950000),
    text: m.text,
    sentiment: m.sentiment,
    virality: randInt(20, 100),
    likes: randInt(50, 15000),
    shares: randInt(10, 5000),
    comments: randInt(5, 2000),
    hoursAgo: randInt(0, 23),
    isOwn: m.isOwn,
    brandName: m.brand,
  };
});

// ─── ALERTS ──────────────────────────────────────────────────────────────────
const ALERTS_DATA = [
  {
    id: 1,
    severity: "Critical",
    title: "Sentiment Spike Detected",
    description:
      "BrandX sentiment dropped 8.3 points in the last 2 hours following a viral negative thread on Reddit.",
    brand: "BrandX",
    platform: "Reddit",
    type: "Sentiment Drop",
    minutesAgo: 14,
    resolved: false,
  },
  {
    id: 2,
    severity: "Warning",
    title: "Rival A Price Cut",
    description:
      "Rival A reduced their flagship product price by 12%, potentially impacting BrandX's competitive positioning.",
    brand: "Rival A",
    platform: "News",
    type: "Price Change",
    minutesAgo: 32,
    resolved: false,
  },
  {
    id: 3,
    severity: "Opportunity",
    title: "Rival C Negative Surge",
    description:
      "Rival C experiencing 340% increase in negative mentions due to product recall. Opportunity to capture market share.",
    brand: "Rival C",
    platform: "Twitter",
    type: "Competitor Issue",
    minutesAgo: 47,
    resolved: false,
  },
  {
    id: 4,
    severity: "Critical",
    title: "Viral Negative Post",
    description:
      "A post criticizing BrandX customer service has reached 45K impressions and climbing rapidly on TikTok.",
    brand: "BrandX",
    platform: "TikTok",
    type: "Viral Content",
    minutesAgo: 68,
    resolved: true,
  },
  {
    id: 5,
    severity: "Info",
    title: "Weekly Report Ready",
    description:
      "Your automated weekly sentiment analysis report is ready for review and download.",
    brand: "BrandX",
    platform: "System",
    type: "Report",
    minutesAgo: 90,
    resolved: true,
  },
  {
    id: 6,
    severity: "Warning",
    title: "Mention Volume Spike",
    description:
      "BrandX mentions on Twitter increased 280% in the past hour. Investigate trending hashtags.",
    brand: "BrandX",
    platform: "Twitter",
    type: "Mention Spike",
    minutesAgo: 103,
    resolved: false,
  },
  {
    id: 7,
    severity: "Opportunity",
    title: "Influencer Positive Post",
    description:
      "Macro-influencer with 2.4M followers posted a positive review of BrandX. Engagement growing fast.",
    brand: "BrandX",
    platform: "Instagram",
    type: "Influencer",
    minutesAgo: 145,
    resolved: false,
  },
  {
    id: 8,
    severity: "Info",
    title: "Pricing Benchmark Updated",
    description:
      "Weekly competitor pricing benchmark has been updated with latest market data.",
    brand: "All",
    platform: "System",
    type: "Data Update",
    minutesAgo: 210,
    resolved: true,
  },
  {
    id: 9,
    severity: "Warning",
    title: "Reddit AMA Backlash",
    description:
      "BrandX AMA on r/technology received mixed reception with 23% negative sentiment vs 15% average.",
    brand: "BrandX",
    platform: "Reddit",
    type: "Sentiment Drop",
    minutesAgo: 285,
    resolved: false,
  },
  {
    id: 10,
    severity: "Critical",
    title: "Crisis Risk Elevated",
    description:
      "Combined signals suggest elevated crisis risk. Recommend activating response team standby protocol.",
    brand: "BrandX",
    platform: "All",
    type: "Crisis Risk",
    minutesAgo: 340,
    resolved: true,
  },
  {
    id: 11,
    severity: "Opportunity",
    title: "Rival B Losing Ground",
    description:
      "Rival B's sentiment score is at a 6-month low. 18% of their most engaged users are comparing to BrandX.",
    brand: "Rival B",
    platform: "Twitter",
    type: "Competitor Issue",
    minutesAgo: 420,
    resolved: false,
  },
  {
    id: 12,
    severity: "Info",
    title: "Share of Voice +3%",
    description:
      "BrandX share of voice increased from 39% to 42% this week, maintaining category leadership.",
    brand: "BrandX",
    platform: "All",
    type: "Share of Voice",
    minutesAgo: 480,
    resolved: true,
  },
];

// ─── KEYWORDS ────────────────────────────────────────────────────────────────
const KEYWORDS = [
  {
    word: "quality",
    frequency: 92,
    sentiment: "positive" as const,
    count: 14240,
  },
  {
    word: "pricing",
    frequency: 78,
    sentiment: "neutral" as const,
    count: 11830,
  },
  {
    word: "delivery",
    frequency: 65,
    sentiment: "negative" as const,
    count: 9640,
  },
  {
    word: "support",
    frequency: 88,
    sentiment: "positive" as const,
    count: 13100,
  },
  {
    word: "features",
    frequency: 74,
    sentiment: "positive" as const,
    count: 10920,
  },
  {
    word: "value",
    frequency: 85,
    sentiment: "positive" as const,
    count: 12580,
  },
  {
    word: "reliable",
    frequency: 70,
    sentiment: "positive" as const,
    count: 10340,
  },
  {
    word: "innovative",
    frequency: 61,
    sentiment: "positive" as const,
    count: 8870,
  },
  {
    word: "competitor",
    frequency: 54,
    sentiment: "neutral" as const,
    count: 7820,
  },
  {
    word: "discount",
    frequency: 46,
    sentiment: "neutral" as const,
    count: 6450,
  },
];

// ─── HEATMAP_DATA ────────────────────────────────────────────────────────────
export const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const HEATMAP_DATA: number[][] = Array.from({ length: 7 }, (_, day) =>
  Array.from({ length: 24 }, (_, hour) => {
    const isWeekday = day <= 4;
    const isPeak = hour >= 13 && hour <= 17;
    const isLow = hour <= 5;
    if (isLow) return Math.floor(randRange(1, 6));
    if (isWeekday && isPeak) return Math.floor(randRange(30, 81));
    if (isWeekday) return Math.floor(randRange(10, 30));
    if (isPeak) return Math.floor(randRange(15, 40));
    return Math.floor(randRange(5, 20));
  }),
);

// ─── PLATFORM COLORS ─────────────────────────────────────────────────────────
const PLATFORM_COLORS: Record<string, string> = {
  Twitter: "#1DA1F2",
  Instagram: "#E1306C",
  Reddit: "#FF4500",
  TikTok: "#010101",
  News: "#6366f1",
};

export const SEVERITY_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  Critical: { bg: "#fde8e8", text: "#a32d2d", border: "#e24b4a" },
  Warning: { bg: "#fff8e0", text: "#7a5c00", border: "#e8a020" },
  Opportunity: { bg: "#e0f7ee", text: "#0d6f47", border: "#3abc88" },
  Info: { bg: "#eef2ff", text: "#3730a3", border: "#6366f1" },
};

// ─── HELPER COMPONENTS ───────────────────────────────────────────────────────
function SentimentBadge({ s }: { s: Sentiment }) {
  const map: Record<Sentiment, { bg: string; text: string }> = {
    Positive: { bg: "#e0f7ee", text: "#0d6f47" },
    Negative: { bg: "#fde8e8", text: "#a32d2d" },
    Neutral: { bg: "#f0faf5", text: "#3abc88" },
  };
  const c = map[s];
  return (
    <span
      style={{
        background: c.bg,
        color: c.text,
        padding: "2px 8px",
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      {s}
    </span>
  );
}

function Card({
  children,
  style,
}: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #a8e8cc",
        borderRadius: 12,
        padding: 16,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontWeight: 700,
        fontSize: 13,
        color: "#1f9e6e",
        marginBottom: 12,
        textTransform: "uppercase",
        letterSpacing: "0.05em",
      }}
    >
      {children}
    </div>
  );
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ color: string; name: string; value: number }>;
  label?: string | number;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #a8e8cc",
        borderRadius: 8,
        padding: "10px 14px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      {label !== undefined && (
        <div
          style={{
            color: "#1f9e6e",
            fontWeight: 600,
            marginBottom: 6,
            fontSize: 12,
          }}
        >
          Day {label}
        </div>
      )}
      {payload.map((p) => (
        <div
          key={`${p.name}-${p.value}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 12,
            marginBottom: 2,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: p.color,
              flexShrink: 0,
            }}
          />
          <span style={{ color: "#042318" }}>
            {p.name}: <strong>{p.value}</strong>
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── DASHBOARD PAGE ───────────────────────────────────────────────────────────
function DashboardPage({ sentimentScore }: { sentimentScore: number }) {
  const [counts, setCounts] = useState({ mentions: 0, sov: 0, pricing: 0 });
  const [barWidths, setBarWidths] = useState<number[]>(KEYWORDS.map(() => 0));

  useEffect(() => {
    let step = 0;
    const total = 20;
    const iv = setInterval(() => {
      step++;
      const pct = Math.min(step / total, 1);
      const ease = 1 - (1 - pct) ** 3;
      setCounts({
        mentions: Math.floor(14892 * ease),
        sov: Math.floor(42 * ease),
        pricing: Math.floor(61 * ease),
      });
      if (pct >= 1) clearInterval(iv);
    }, 40);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setBarWidths(KEYWORDS.map((k) => k.frequency));
    }, 300);
    return () => clearTimeout(t);
  }, []);

  const last24 = SENTIMENT_HISTORY.slice(-24);
  const sparkData = SENTIMENT_HISTORY.slice(-6).map((d) => ({ v: d.brandx }));

  const platformData = [
    { platform: "Twitter", positive: 45, neutral: 30, negative: 25 },
    { platform: "Instagram", positive: 55, neutral: 28, negative: 17 },
    { platform: "Reddit", positive: 38, neutral: 35, negative: 27 },
    { platform: "TikTok", positive: 62, neutral: 22, negative: 16 },
    { platform: "News", positive: 48, neutral: 40, negative: 12 },
  ];

  const competitorMatrix = [
    {
      brand: "BrandX",
      score: sentimentScore,
      delta: +3.2,
      mentions: 14892,
      risk: "LOW",
      isOwn: true,
    },
    {
      brand: "Rival A",
      score: 71.4,
      delta: +0.8,
      mentions: 9340,
      risk: "LOW",
      isOwn: false,
    },
    {
      brand: "Rival B",
      score: 68.1,
      delta: -1.4,
      mentions: 7210,
      risk: "MEDIUM",
      isOwn: false,
    },
    {
      brand: "Rival C",
      score: 63.7,
      delta: -4.2,
      mentions: 11540,
      risk: "HIGH",
      isOwn: false,
    },
  ];

  const emotionData = [
    { subject: "Joy", brand: 82, avg: 60 },
    { subject: "Trust", brand: 78, avg: 65 },
    { subject: "Surprise", brand: 55, avg: 50 },
    { subject: "Anger", brand: 18, avg: 35 },
    { subject: "Fear", brand: 22, avg: 30 },
    { subject: "Disgust", brand: 12, avg: 25 },
  ];

  const riskStyle = (risk: string) => {
    if (risk === "LOW") return { bg: "#e0f7ee", text: "#0d6f47" };
    if (risk === "MEDIUM") return { bg: "#fff8e0", text: "#7a5c00" };
    return { bg: "#fde8e8", text: "#a32d2d" };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Row 1 — KPI Cards */}
      <div style={{ display: "flex", gap: 16 }}>
        {/* Card 1: Brand Sentiment */}
        <Card style={{ flex: 1 }}>
          <CardTitle>Brand Sentiment</CardTitle>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 8,
              marginBottom: 4,
            }}
          >
            <span
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: "#042318",
                lineHeight: 1,
              }}
            >
              {sentimentScore.toFixed(1)}
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                color: "#3abc88",
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              <ArrowUpRight size={14} />
              <span>+3.2</span>
            </span>
          </div>
          <div style={{ height: 50 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sparkData}>
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke="#3abc88"
                  strokeWidth={2}
                  dot={false}
                  animationDuration={600}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Card 2: Total Mentions */}
        <Card style={{ flex: 1 }}>
          <CardTitle>Total Mentions</CardTitle>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <span
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: "#042318",
                lineHeight: 1,
              }}
            >
              {counts.mentions.toLocaleString()}
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                color: "#3abc88",
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              <ArrowUpRight size={14} />
              +18%
            </span>
          </div>
          <div
            style={{
              background: "#f0faf5",
              borderRadius: 99,
              height: 6,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${(counts.mentions / 14892) * 65}%`,
                background: "#3abc88",
                height: "100%",
                borderRadius: 99,
                transition: "width 0.4s ease",
              }}
            />
          </div>
          <div style={{ fontSize: 11, color: "#3abc88", marginTop: 4 }}>
            65% of monthly target
          </div>
        </Card>

        {/* Card 3: Share of Voice */}
        <Card style={{ flex: 1 }}>
          <CardTitle>Share of Voice</CardTitle>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 80, height: 80, flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={BRANDS.map((b, i) => ({
                      name: b.name,
                      value: [42, 24, 20, 14][i],
                    }))}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    innerRadius={22}
                    outerRadius={36}
                    animationDuration={600}
                  >
                    {BRANDS.map((b) => (
                      <Cell key={b.id} fill={b.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => `${v}%`}
                    contentStyle={{
                      border: "1px solid #a8e8cc",
                      borderRadius: 8,
                      fontSize: 11,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: "#042318",
                  lineHeight: 1,
                }}
              >
                {counts.sov}%
              </span>
              <div
                style={{
                  marginTop: 6,
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                {BRANDS.map((b, i) => (
                  <div
                    key={b.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 10,
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: b.color,
                      }}
                    />
                    <span style={{ color: "#042318" }}>
                      {b.name}: {[42, 24, 20, 14][i]}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Card 4: Pricing Pressure */}
        <Card style={{ flex: 1 }}>
          <CardTitle>Pricing Pressure</CardTitle>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <span
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: "#7a5c00",
                lineHeight: 1,
              }}
            >
              6.1
            </span>
            <span style={{ color: "#7a5c00", fontSize: 14, marginBottom: 4 }}>
              /10
            </span>
            <span
              style={{
                background: "#fff8e0",
                color: "#7a5c00",
                padding: "2px 8px",
                borderRadius: 99,
                fontSize: 11,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              Moderate
            </span>
          </div>
          <div
            style={{
              background: "#f0faf5",
              borderRadius: 99,
              height: 6,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${counts.pricing}%`,
                background: "#e8a020",
                height: "100%",
                borderRadius: 99,
                transition: "width 0.4s ease",
              }}
            />
          </div>
          <div style={{ fontSize: 11, color: "#7a5c00", marginTop: 4 }}>
            61% — above avg threshold
          </div>
        </Card>

        {/* Card 5: Crisis Risk */}
        <Card style={{ flex: 1 }}>
          <CardTitle>Crisis Risk</CardTitle>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              paddingTop: 8,
            }}
          >
            <ShieldCheck size={36} style={{ color: "#3abc88" }} />
            <span
              style={{
                background: "#e0f7ee",
                color: "#0d6f47",
                padding: "4px 16px",
                borderRadius: 99,
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              LOW
            </span>
            <span style={{ fontSize: 11, color: "#3abc88" }}>
              No critical triggers active
            </span>
          </div>
        </Card>
      </div>

      {/* Row 2 */}
      <div style={{ display: "flex", gap: 16 }}>
        {/* Sentiment Trend */}
        <Card style={{ flex: "0 0 60%" }}>
          <CardTitle>Sentiment Trend — All Brands</CardTitle>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={last24}
              margin={{ top: 4, right: 8, bottom: 0, left: -10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e8f8f0" />
              <XAxis dataKey="day" tick={{ fill: "#3abc88", fontSize: 11 }} />
              <YAxis
                domain={[50, 90]}
                tick={{ fill: "#3abc88", fontSize: 11 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="brandx"
                name="BrandX"
                stroke="#3abc88"
                strokeWidth={2.5}
                dot={false}
                animationDuration={600}
              />
              <Line
                type="monotone"
                dataKey="rivalA"
                name="Rival A"
                stroke="#5579d8"
                strokeWidth={2}
                dot={false}
                animationDuration={600}
              />
              <Line
                type="monotone"
                dataKey="rivalB"
                name="Rival B"
                stroke="#e8a020"
                strokeWidth={2}
                dot={false}
                animationDuration={600}
              />
              <Line
                type="monotone"
                dataKey="rivalC"
                name="Rival C"
                stroke="#d4537e"
                strokeWidth={2}
                dot={false}
                animationDuration={600}
              />
            </LineChart>
          </ResponsiveContainer>
          <div
            style={{
              display: "flex",
              gap: 20,
              justifyContent: "center",
              marginTop: 8,
            }}
          >
            {BRANDS.map((b) => (
              <div
                key={b.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 2,
                    background: b.color,
                  }}
                />
                <span style={{ color: "#042318" }}>{b.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Platform Breakdown */}
        <Card style={{ flex: 1 }}>
          <CardTitle>Platform Breakdown</CardTitle>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              layout="vertical"
              data={platformData}
              margin={{ top: 4, right: 50, bottom: 0, left: 10 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e8f8f0"
                horizontal={false}
              />
              <XAxis
                type="number"
                domain={[0, 100]}
                tick={{ fill: "#3abc88", fontSize: 10 }}
                tickFormatter={(v) => `${v}%`}
              />
              <YAxis
                type="category"
                dataKey="platform"
                tick={{ fill: "#042318", fontSize: 12 }}
                width={70}
              />
              <Tooltip
                contentStyle={{
                  border: "1px solid #a8e8cc",
                  borderRadius: 8,
                  fontSize: 11,
                }}
              />
              <Bar
                dataKey="positive"
                name="Positive"
                stackId="a"
                fill="#3abc88"
                animationDuration={600}
              />
              <Bar
                dataKey="neutral"
                name="Neutral"
                stackId="a"
                fill="#a8e8cc"
                animationDuration={600}
              />
              <Bar
                dataKey="negative"
                name="Negative"
                stackId="a"
                fill="#e24b4a"
                animationDuration={600}
              />
            </BarChart>
          </ResponsiveContainer>
          <div
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              marginTop: 4,
            }}
          >
            {[
              ["#3abc88", "Positive"],
              ["#a8e8cc", "Neutral"],
              ["#e24b4a", "Negative"],
            ].map(([c, l]) => (
              <div
                key={l}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 11,
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    background: c,
                  }}
                />
                <span style={{ color: "#042318" }}>{l}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 3 */}
      <div style={{ display: "flex", gap: 16 }}>
        {/* Competitor Matrix */}
        <Card style={{ flex: "0 0 40%" }}>
          <CardTitle>Competitor Matrix</CardTitle>
          <table
            style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}
          >
            <thead>
              <tr>
                {["Brand", "Score", "24h Δ", "Mentions", "Risk", "Action"].map(
                  (h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        padding: "6px 8px",
                        color: "#1f9e6e",
                        fontWeight: 700,
                        borderBottom: "1px solid #a8e8cc",
                        fontSize: 11,
                      }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {competitorMatrix.map((row) => {
                const rs = riskStyle(row.risk);
                return (
                  <tr
                    key={row.brand}
                    style={{
                      background: row.isOwn ? "#d6f5e7" : "transparent",
                    }}
                  >
                    <td
                      style={{
                        padding: "8px 8px",
                        color: "#042318",
                        fontWeight: row.isOwn ? 700 : 400,
                      }}
                    >
                      {row.brand}
                    </td>
                    <td style={{ padding: "8px 8px" }}>
                      <span
                        style={{
                          background: row.isOwn ? "#3abc88" : "#f0faf5",
                          color: row.isOwn ? "#fff" : "#042318",
                          padding: "2px 8px",
                          borderRadius: 99,
                          fontWeight: 600,
                        }}
                      >
                        {row.score.toFixed(1)}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "8px 8px",
                        color: row.delta > 0 ? "#0d6f47" : "#a32d2d",
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      {row.delta > 0 ? (
                        <ArrowUpRight size={12} />
                      ) : (
                        <ArrowDownRight size={12} />
                      )}
                      {Math.abs(row.delta).toFixed(1)}
                    </td>
                    <td style={{ padding: "8px 8px", color: "#042318" }}>
                      {row.mentions.toLocaleString()}
                    </td>
                    <td style={{ padding: "8px 8px" }}>
                      <span
                        style={{
                          background: rs.bg,
                          color: rs.text,
                          padding: "2px 8px",
                          borderRadius: 99,
                          fontSize: 10,
                          fontWeight: 700,
                        }}
                      >
                        {row.risk}
                      </span>
                    </td>
                    <td style={{ padding: "8px 8px" }}>
                      <button
                        type="button"
                        style={{
                          background: "#3abc88",
                          color: "#fff",
                          border: "none",
                          padding: "3px 10px",
                          borderRadius: 6,
                          cursor: "pointer",
                          fontSize: 11,
                          fontWeight: 600,
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>

        {/* Emotion Radar */}
        <Card style={{ flex: "0 0 30%" }}>
          <CardTitle>Emotion Radar</CardTitle>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart
              data={emotionData}
              margin={{ top: 0, right: 20, bottom: 0, left: 20 }}
            >
              <PolarGrid stroke="#a8e8cc" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "#042318", fontSize: 11 }}
              />
              <PolarRadiusAxis
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />
              <Radar
                name="BrandX"
                dataKey="brand"
                stroke="#3abc88"
                fill="#3abc88"
                fillOpacity={0.3}
                animationDuration={600}
              />
              <Radar
                name="Category Avg"
                dataKey="avg"
                stroke="#999"
                fill="none"
                strokeDasharray="4 2"
                animationDuration={600}
              />
            </RadarChart>
          </ResponsiveContainer>
          <div
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              marginTop: 4,
            }}
          >
            {[
              ["#3abc88", "BrandX"],
              ["#999", "Category Avg"],
            ].map(([c, l]) => (
              <div
                key={l}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11,
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    background: c,
                  }}
                />
                <span style={{ color: "#042318" }}>{l}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Keywords */}
        <Card style={{ flex: 1 }}>
          <CardTitle>Top Keywords</CardTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {KEYWORDS.map((k, i) => (
              <div
                key={k.word}
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <span
                  style={{
                    background: "#d6f5e7",
                    color: "#0d5a3c",
                    padding: "2px 8px",
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 600,
                    width: 80,
                    textAlign: "center",
                    flexShrink: 0,
                  }}
                >
                  {k.word}
                </span>
                <div
                  style={{
                    flex: 1,
                    background: "#f0faf5",
                    borderRadius: 99,
                    height: 6,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barWidths[i]}%`,
                      background:
                        k.sentiment === "positive"
                          ? "#3abc88"
                          : k.sentiment === "negative"
                            ? "#e24b4a"
                            : "#a8e8cc",
                      height: "100%",
                      borderRadius: 99,
                      transition: "width 0.8s ease",
                    }}
                  />
                </div>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background:
                      k.sentiment === "positive"
                        ? "#3abc88"
                        : k.sentiment === "negative"
                          ? "#e24b4a"
                          : "#a8e8cc",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    color: "#042318",
                    width: 50,
                    textAlign: "right",
                    flexShrink: 0,
                  }}
                >
                  {k.count.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── LIVE FEED PAGE ───────────────────────────────────────────────────────────
const POST_TEMPLATES = [
  "Just tried @BrandX new feature, absolutely love it! #BrandX #tech",
  "@BrandX customer support is quick and helpful! #impressed",
  "Comparing @BrandX vs @RivalA — BrandX wins on price!",
  "Disappointed with @RivalC delivery times lately #slowshipping",
  "@BrandX just announced a price drop, great news for consumers! #value",
  "The @BrandX quality is unmatched in this price range. Highly recommend!",
  "@RivalA new campaign looks impressive. Real competition for @BrandX",
  "Wow the @BrandX update is smoother than ever. Great product team! #impressed",
];

function generatePost(id: number) {
  const platform = PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)];
  const sentiment = SENTIMENTS[Math.floor(Math.random() * SENTIMENTS.length)];
  const text =
    POST_TEMPLATES[Math.floor(Math.random() * POST_TEMPLATES.length)];
  const handles = HANDLES_BY_PLATFORM[platform];
  const names = NAMES[platform];
  const idx = Math.floor(Math.random() * handles.length);
  return {
    id,
    platform,
    handle: handles[idx],
    displayName: names[idx],
    followerCount: Math.floor(Math.random() * 900000) + 1000,
    text,
    sentiment,
    virality: Math.floor(Math.random() * 100),
    likes: Math.floor(Math.random() * 10000),
    shares: Math.floor(Math.random() * 3000),
    comments: Math.floor(Math.random() * 2000),
    hoursAgo: 0,
    isOwn: Math.random() > 0.4,
    brandName: "BrandX",
    isNew: true,
  };
}

type Post = (typeof MENTIONS)[0] & { isNew?: boolean };

function extractHashtags(text: string): string[] {
  return text.match(/#\w+/g) || [];
}

function formatTime(hoursAgo: number): string {
  if (hoursAgo === 0) return "just now";
  if (hoursAgo < 1) return `${Math.round(hoursAgo * 60)}m ago`;
  return `${hoursAgo}h ago`;
}

function formatFollowers(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return String(n);
}

function PostCard({ post, idx }: { post: Post; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const hashtags = extractHashtags(post.text);
  let borderColor = "transparent";
  if ((post as Post & { isNew?: boolean }).isNew) borderColor = "#3abc88";
  else if (post.sentiment === "Negative" && !post.isOwn)
    borderColor = "#e24b4a";
  else if (post.sentiment === "Positive" && post.isOwn) borderColor = "#3abc88";

  const textWithHashtags = post.text.split(/(#\w+)/).map((part) =>
    part.startsWith("#") ? (
      <span key={part} style={{ color: "#3abc88", fontWeight: 500 }}>
        {part}
      </span>
    ) : (
      part
    ),
  );

  return (
    <div
      data-ocid={`feed.item.${idx + 1}`}
      className={
        (post as Post & { isNew?: boolean }).isNew ? "slide-in-top" : ""
      }
      style={{
        background: "#fff",
        border: "1px solid #a8e8cc",
        borderLeft: `4px solid ${borderColor}`,
        borderRadius: 10,
        padding: 14,
        display: "flex",
        gap: 12,
        marginBottom: 10,
      }}
    >
      {/* Left: platform + avatar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: PLATFORM_COLORS[post.platform],
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}>
            {post.platform.slice(0, 2)}
          </span>
        </div>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: "#d6f5e7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 12,
            color: "#0d5a3c",
          }}
        >
          {post.displayName.slice(0, 2).toUpperCase()}
        </div>
      </div>

      {/* Center */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 4,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontWeight: 700, color: "#042318", fontSize: 13 }}>
            {post.displayName}
          </span>
          <span style={{ color: "#3abc88", fontSize: 12 }}>{post.handle}</span>
          <span style={{ color: "#a8e8cc", fontSize: 12 }}>·</span>
          <span style={{ color: "#3abc88", fontSize: 11 }}>
            {formatTime(post.hoursAgo)}
          </span>
          <span style={{ color: "#a8e8cc", fontSize: 11 }}>
            {formatFollowers(post.followerCount)} followers
          </span>
        </div>
        <button
          type="button"
          style={{
            fontSize: 13,
            color: "#042318",
            lineHeight: 1.5,
            cursor: "pointer",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: expanded ? undefined : 3,
            background: "none",
            border: "none",
            padding: 0,
            textAlign: "left",
            width: "100%",
          }}
          onClick={() => setExpanded(!expanded)}
        >
          {textWithHashtags}
        </button>
        {hashtags.length > 0 && (
          <div
            style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 6 }}
          >
            {hashtags.map((h) => (
              <span
                key={h}
                style={{
                  fontSize: 11,
                  color: "#3abc88",
                  background: "#f0faf5",
                  padding: "1px 6px",
                  borderRadius: 99,
                }}
              >
                {h}
              </span>
            ))}
          </div>
        )}
        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          {[
            { icon: <Reply size={12} />, label: "Reply" },
            { icon: <Bookmark size={12} />, label: "Save" },
            { icon: <Flag size={12} />, label: "Flag" },
          ].map((btn) => (
            <button
              type="button"
              key={btn.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                background: "transparent",
                border: "1px solid #a8e8cc",
                color: "#3abc88",
                padding: "3px 8px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 11,
                fontWeight: 500,
              }}
            >
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          alignItems: "flex-end",
          flexShrink: 0,
          minWidth: 110,
        }}
      >
        <SentimentBadge s={post.sentiment as Sentiment} />
        <div style={{ width: "100%" }}>
          <div style={{ fontSize: 10, color: "#3abc88", marginBottom: 2 }}>
            Virality {post.virality}
          </div>
          <div
            style={{
              background: "#f0faf5",
              borderRadius: 99,
              height: 5,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${post.virality}%`,
                background: "#3abc88",
                height: "100%",
                borderRadius: 99,
              }}
            />
          </div>
        </div>
        <div
          style={{ display: "flex", gap: 8, fontSize: 10, color: "#3abc88" }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Heart size={10} />
            {post.likes.toLocaleString()}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Share2 size={10} />
            {post.shares.toLocaleString()}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 2 }}>
            <MessageCircle size={10} />
            {post.comments.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

function LiveFeedPage({ mentionCount }: { mentionCount: number }) {
  const [platformFilter, setPlatformFilter] = useState<string>("All");
  const [sentimentFilter, setSentimentFilter] = useState<string>("All");
  const [minFollowers, setMinFollowers] = useState(0);
  const [sort, setSort] = useState("Latest");
  const [posts, setPosts] = useState<Post[]>(
    MENTIONS.slice(0, 15).map((m) => ({ ...m, isNew: false })),
  );
  const [isHovered, setIsHovered] = useState(false);
  const postIdRef = useRef(100);
  const [mentionsPerMin, setMentionsPerMin] = useState(10);

  const platformSplit = [
    { name: "Twitter", value: 38, fill: "#1DA1F2" },
    { name: "Instagram", value: 22, fill: "#E1306C" },
    { name: "Reddit", value: 18, fill: "#FF4500" },
    { name: "TikTok", value: 14, fill: "#010101" },
    { name: "News", value: 8, fill: "#6366f1" },
  ];

  const topHashtags = [
    { tag: "#BrandX", count: 4820 },
    { tag: "#innovation", count: 2340 },
    { tag: "#quality", count: 1980 },
    { tag: "#competitive", count: 1560 },
    { tag: "#value", count: 1230 },
    { tag: "#impressed", count: 980 },
  ];

  useEffect(() => {
    const iv = setInterval(() => {
      if (!isHovered) {
        postIdRef.current++;
        const newPost = { ...generatePost(postIdRef.current), isNew: true };
        setPosts((prev) => {
          const updated = [newPost as Post, ...prev.slice(0, 29)];
          return updated;
        });
        setTimeout(() => {
          setPosts((prev) =>
            prev.map((p) => (p.id === newPost.id ? { ...p, isNew: false } : p)),
          );
        }, 2000);
      }
    }, 5000);
    return () => clearInterval(iv);
  }, [isHovered]);

  useEffect(() => {
    const iv = setInterval(() => {
      setMentionsPerMin((prev) =>
        Math.max(8, prev + Math.floor((Math.random() - 0.5) * 4)),
      );
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  const filteredPosts = useMemo(() => {
    let p = posts;
    if (platformFilter !== "All")
      p = p.filter((x) => x.platform === platformFilter);
    if (sentimentFilter !== "All")
      p = p.filter((x) => x.sentiment === sentimentFilter);
    p = p.filter((x) => x.followerCount >= minFollowers);
    if (sort === "Highest Virality")
      p = [...p].sort((a, b) => b.virality - a.virality);
    else if (sort === "Most Engagement")
      p = [...p].sort(
        (a, b) =>
          b.likes + b.shares + b.comments - (a.likes + a.shares + a.comments),
      );
    return p;
  }, [posts, platformFilter, sentimentFilter, minFollowers, sort]);

  const formatSlider = (v: number) =>
    v >= 1000000 ? "1M+" : v >= 1000 ? `${(v / 1000).toFixed(0)}K+` : String(v);

  const pillStyle = (active: boolean) => ({
    padding: "5px 14px",
    borderRadius: 99,
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 600,
    border: "1px solid #a8e8cc",
    background: active ? "#3abc88" : "transparent",
    color: active ? "#fff" : "#3abc88",
    transition: "all 0.15s ease",
  });

  return (
    <div style={{ display: "flex", gap: 16, minHeight: 600 }}>
      {/* Main feed */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Filter bar */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #a8e8cc",
            borderRadius: 10,
            padding: "12px 16px",
            marginBottom: 14,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: "#1f9e6e",
                fontWeight: 700,
                marginRight: 4,
              }}
            >
              Platform:
            </span>
            {["All", ...PLATFORMS].map((p) => (
              <button
                type="button"
                key={p}
                style={pillStyle(platformFilter === p)}
                onClick={() => setPlatformFilter(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              gap: 6,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: "#1f9e6e",
                fontWeight: 700,
                marginRight: 4,
              }}
            >
              Sentiment:
            </span>
            {["All", ...SENTIMENTS].map((s) => (
              <button
                type="button"
                key={s}
                style={pillStyle(sentimentFilter === s)}
                onClick={() => setSentimentFilter(s)}
              >
                {s}
              </button>
            ))}
            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 11, color: "#1f9e6e", fontWeight: 700 }}>
                Followers: {formatSlider(minFollowers)}
              </span>
              <input
                type="range"
                min={0}
                max={1000000}
                step={10000}
                value={minFollowers}
                onChange={(e) => setMinFollowers(Number(e.target.value))}
                style={{ width: 100, accentColor: "#3abc88" }}
              />
              <span style={{ fontSize: 11, color: "#1f9e6e", fontWeight: 700 }}>
                Sort:
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                style={{
                  fontSize: 11,
                  border: "1px solid #a8e8cc",
                  borderRadius: 6,
                  padding: "3px 8px",
                  color: "#042318",
                  background: "#fff",
                }}
              >
                {["Latest", "Highest Virality", "Most Engagement"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Posts */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {filteredPosts.length === 0 ? (
            <div style={{ padding: 40, textAlign: "center", color: "#3abc88" }}>
              No posts match your filters.
            </div>
          ) : (
            filteredPosts.map((post, idx) => (
              <PostCard key={post.id} post={post} idx={idx} />
            ))
          )}
        </div>
      </div>

      {/* Stats Panel */}
      <div
        style={{
          width: 260,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <Card>
          <CardTitle>Mentions / min</CardTitle>
          <div
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: "#042318",
              lineHeight: 1,
            }}
          >
            {mentionsPerMin}
          </div>
          <div style={{ fontSize: 11, color: "#3abc88", marginTop: 4 }}>
            {mentionCount.toLocaleString()} total tracked
          </div>
        </Card>

        <Card>
          <CardTitle>Platform Split</CardTitle>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie
                data={platformSplit}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={50}
                animationDuration={600}
              >
                {platformSplit.map((p) => (
                  <Cell key={p.name} fill={p.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  border: "1px solid #a8e8cc",
                  borderRadius: 8,
                  fontSize: 11,
                }}
                formatter={(v) => `${v}%`}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardTitle>Top Hashtags</CardTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {topHashtags.map((h, i) => (
              <div
                key={h.tag}
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <span
                  style={{
                    fontSize: 11,
                    color: "#3abc88",
                    width: 16,
                    fontWeight: 700,
                  }}
                >
                  #{i + 1}
                </span>
                <span style={{ flex: 1, fontSize: 12, color: "#042318" }}>
                  {h.tag}
                </span>
                <span
                  style={{
                    background: "#d6f5e7",
                    color: "#0d5a3c",
                    padding: "1px 8px",
                    borderRadius: 99,
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  {h.count.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle>Sentiment Velocity</CardTitle>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <TrendingUp size={24} style={{ color: "#3abc88" }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#042318" }}>
                Getting better
              </div>
              <div style={{ fontSize: 11, color: "#3abc88" }}>+4.2% / hr</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── COMPETITOR DATA ──────────────────────────────────────────────────────────
const COMPETITOR_PROFILES: Record<
  number,
  {
    website: string;
    founded: number;
    strengths: string[];
    weaknesses: string[];
    campaigns: { name: string; dates: string; reach: string; impact: number }[];
    swot: { S: string[]; W: string[]; O: string[]; T: string[] };
  }
> = {
  1: {
    website: "brandx.com",
    founded: 2014,
    strengths: [
      "Strong brand recognition",
      "Premium quality perception",
      "Excellent customer support",
    ],
    weaknesses: [
      "Higher price point",
      "Limited product range",
      "Slower shipping",
    ],
    campaigns: [
      {
        name: "Spring Launch 2026",
        dates: "Mar 1–Apr 15",
        reach: "4.2M",
        impact: +6.8,
      },
      {
        name: "Loyalty Rewards Q1",
        dates: "Jan 10–Mar 31",
        reach: "2.1M",
        impact: +4.1,
      },
      {
        name: "Premium Tier Rebrand",
        dates: "Feb 14–Mar 14",
        reach: "3.8M",
        impact: +3.4,
      },
    ],
    swot: {
      S: [
        "Market leader brand equity",
        "Best-in-class support NPS",
        "Premium product perception",
      ],
      W: [
        "Price sensitivity from rivals",
        "Narrow SKU portfolio",
        "Delivery speed vs competitors",
      ],
      O: [
        "Rival C decline = share grab",
        "Instagram influencer gap untapped",
        "Gen Z loyalty program",
      ],
      T: [
        "Rival A aggressive pricing",
        "Rival B feature innovation",
        "Economic downturn risk",
      ],
    },
  },
  2: {
    website: "rivala.io",
    founded: 2016,
    strengths: [
      "Competitive pricing",
      "Wide product range",
      "Fast delivery network",
    ],
    weaknesses: [
      "Lower quality perception",
      "Poor customer support",
      "Mixed review scores",
    ],
    campaigns: [
      {
        name: "Price Drop Blitz",
        dates: "Mar 15–Apr 5",
        reach: "3.1M",
        impact: +3.2,
      },
      {
        name: "Spring Mega Sale",
        dates: "Feb 20–Mar 5",
        reach: "2.4M",
        impact: +2.8,
      },
      {
        name: "Feature Comparison Push",
        dates: "Jan 3–Jan 31",
        reach: "1.9M",
        impact: -1.2,
      },
    ],
    swot: {
      S: [
        "Lowest-cost operations",
        "Fast last-mile delivery",
        "High product variety",
      ],
      W: [
        "Brand trust deficit",
        "Support satisfaction 3.1/5",
        "Quality control incidents",
      ],
      O: [
        "Value-conscious consumer shift",
        "B2B channel expansion",
        "Price parity with BrandX",
      ],
      T: [
        "BrandX premium retention",
        "Rival B innovation pressure",
        "Supply chain fragility",
      ],
    },
  },
  3: {
    website: "rivalb.co",
    founded: 2018,
    strengths: [
      "Innovative features",
      "Young demographic appeal",
      "Social media presence",
    ],
    weaknesses: [
      "Volatile pricing",
      "Inconsistent quality",
      "Limited availability",
    ],
    campaigns: [
      {
        name: "Gen Z Creator Series",
        dates: "Apr 1–Apr 30",
        reach: "5.8M",
        impact: +5.1,
      },
      {
        name: "TikTok Challenge",
        dates: "Mar 5–Mar 20",
        reach: "4.4M",
        impact: +4.7,
      },
      {
        name: "Flash Weekend Deals",
        dates: "Feb 7–Feb 9",
        reach: "1.6M",
        impact: -0.9,
      },
    ],
    swot: {
      S: [
        "Product innovation pace",
        "Under-25 market share",
        "Viral content capability",
      ],
      W: [
        "No premium perception",
        "Price fluctuation alienates buyers",
        "Distribution gaps",
      ],
      O: [
        "Expand to older demographics",
        "Retail partnerships",
        "Product line consistency",
      ],
      T: [
        "BrandX quality gap widens",
        "Pricing wars unsustainable",
        "Inventory shortfalls",
      ],
    },
  },
  4: {
    website: "rivalc.net",
    founded: 2011,
    strengths: [
      "Price leader",
      "Global distribution presence",
      "Legacy brand recognition",
    ],
    weaknesses: [
      "Declining sentiment scores",
      "Poor quality perception",
      "Slow product innovation",
    ],
    campaigns: [
      {
        name: "Recall Recovery Campaign",
        dates: "Mar 20–Apr 30",
        reach: "2.2M",
        impact: -4.3,
      },
      {
        name: "Heritage Brand Refresh",
        dates: "Jan 15–Feb 28",
        reach: "1.4M",
        impact: -1.8,
      },
      {
        name: "Clearance Price Push",
        dates: "Feb 1–Feb 15",
        reach: "1.1M",
        impact: -2.1,
      },
    ],
    swot: {
      S: [
        "Global logistics network",
        "Lowest price floor",
        "Brand recognition 10+ yrs",
      ],
      W: [
        "Ongoing quality issues",
        "Recall damage lasting",
        "Digital transformation lag",
      ],
      O: [
        "Reposition as value tier",
        "Partner with third-party quality labs",
        "Market exit creates gap",
      ],
      T: [
        "Permanent brand damage",
        "Regulatory scrutiny",
        "Market share bleeding to all rivals",
      ],
    },
  },
};

// ─── COMPETITORS PAGE ─────────────────────────────────────────────────────────
export function CompetitorsPage() {
  const [focusedBrand, setFocusedBrand] = useState(2);
  const [heatmapTooltip, setHeatmapTooltip] = useState<{
    day: number;
    hour: number;
    count: number;
    x: number;
    y: number;
  } | null>(null);

  const last30 = SENTIMENT_HISTORY.slice(-30);
  const focusedBrandObj = BRANDS.find((b) => b.id === focusedBrand)!;
  const focusedKey = (["brandx", "rivalA", "rivalB", "rivalC"] as const)[
    focusedBrand - 1
  ];

  const sovData = last30.map((_, i) => {
    const base = [42, 24, 20, 14];
    const noise = [
      rand() * 4 - 2,
      rand() * 3 - 1.5,
      rand() * 3 - 1.5,
      rand() * 2 - 1,
    ];
    const raw = base.map((b, j) =>
      Math.max(5, b + noise[j] + (i / 30) * (j === 0 ? 2 : -0.5)),
    );
    const total = raw.reduce((a, v) => a + v, 0);
    return {
      day: i + 1,
      brandx: +((raw[0] / total) * 100).toFixed(1),
      rivalA: +((raw[1] / total) * 100).toFixed(1),
      rivalB: +((raw[2] / total) * 100).toFixed(1),
      rivalC: +((raw[3] / total) * 100).toFixed(1),
    };
  });

  const profile = COMPETITOR_PROFILES[focusedBrand];
  const latestScore = last30[last30.length - 1][focusedKey];
  const brandxScore = last30[last30.length - 1].brandx;
  const gap = latestScore - brandxScore;
  const spark7 = last30.slice(-7).map((d) => ({ v: d[focusedKey] }));
  const maxHeat = Math.max(...HEATMAP_DATA.flat());

  const areaDataKey = (["brandx", "rivalA", "rivalB", "rivalC"] as const)[
    focusedBrand - 1
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Competitor Tabs */}
      <div style={{ display: "flex", gap: 8 }}>
        {BRANDS.map((b) => (
          <button
            key={b.id}
            type="button"
            data-ocid={`competitors.tab.${b.id}`}
            onClick={() => setFocusedBrand(b.id)}
            style={{
              padding: "8px 20px",
              borderRadius: 8,
              border: "1px solid #a8e8cc",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 13,
              transition: "all 0.15s ease",
              background: focusedBrand === b.id ? "#3abc88" : "#fff",
              color: focusedBrand === b.id ? "#fff" : "#042318",
            }}
          >
            {b.name}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        {/* LEFT 65% */}
        <div
          style={{
            flex: "0 0 65%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Sentiment History */}
          <Card>
            <CardTitle>
              Sentiment History — {focusedBrandObj.name} vs BrandX
            </CardTitle>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart
                data={last30}
                margin={{ top: 4, right: 8, bottom: 0, left: -10 }}
              >
                <defs>
                  <linearGradient id="gradFocus" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={focusedBrandObj.color}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor={focusedBrandObj.color}
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                  <linearGradient id="gradBX" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3abc88" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3abc88" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8f8f0" />
                <XAxis dataKey="day" tick={{ fill: "#3abc88", fontSize: 10 }} />
                <YAxis
                  domain={[50, 90]}
                  tick={{ fill: "#3abc88", fontSize: 10 }}
                />
                <Tooltip content={<CustomTooltip />} />
                {focusedBrand !== 1 && (
                  <Area
                    type="monotone"
                    dataKey="brandx"
                    name="BrandX"
                    stroke="#3abc88"
                    fill="url(#gradBX)"
                    strokeWidth={2}
                    dot={false}
                    animationDuration={600}
                  />
                )}
                <Area
                  type="monotone"
                  dataKey={areaDataKey}
                  name={focusedBrandObj.name}
                  stroke={focusedBrandObj.color}
                  fill="url(#gradFocus)"
                  strokeWidth={2.5}
                  dot={false}
                  animationDuration={600}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Share of Voice */}
          <Card>
            <CardTitle>Share of Voice Over Time</CardTitle>
            <ResponsiveContainer width="100%" height={170}>
              <AreaChart
                data={sovData}
                margin={{ top: 4, right: 8, bottom: 0, left: -10 }}
              >
                <defs>
                  {BRANDS.map((b) => (
                    <linearGradient
                      key={b.id}
                      id={`sovGrad${b.id}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor={b.color} stopOpacity={0.6} />
                      <stop
                        offset="95%"
                        stopColor={b.color}
                        stopOpacity={0.2}
                      />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8f8f0" />
                <XAxis dataKey="day" tick={{ fill: "#3abc88", fontSize: 10 }} />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#3abc88", fontSize: 10 }}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  contentStyle={{
                    border: "1px solid #a8e8cc",
                    borderRadius: 8,
                    fontSize: 11,
                  }}
                  formatter={(v: number) => `${v}%`}
                />
                <Area
                  type="monotone"
                  dataKey="rivalC"
                  name="Rival C"
                  stackId="1"
                  stroke="#d4537e"
                  fill="url(#sovGrad4)"
                  animationDuration={600}
                />
                <Area
                  type="monotone"
                  dataKey="rivalB"
                  name="Rival B"
                  stackId="1"
                  stroke="#e8a020"
                  fill="url(#sovGrad3)"
                  animationDuration={600}
                />
                <Area
                  type="monotone"
                  dataKey="rivalA"
                  name="Rival A"
                  stackId="1"
                  stroke="#5579d8"
                  fill="url(#sovGrad2)"
                  animationDuration={600}
                />
                <Area
                  type="monotone"
                  dataKey="brandx"
                  name="BrandX"
                  stackId="1"
                  stroke="#3abc88"
                  fill="url(#sovGrad1)"
                  animationDuration={600}
                />
              </AreaChart>
            </ResponsiveContainer>
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                marginTop: 6,
              }}
            >
              {BRANDS.map((b) => (
                <div
                  key={b.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    fontSize: 11,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 2,
                      background: b.color,
                      display: "inline-block",
                    }}
                  />
                  <span style={{ color: "#042318" }}>{b.name}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Heatmap */}
          <Card>
            <CardTitle>Mention Volume Heatmap</CardTitle>
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", gap: 4 }}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    marginTop: 0,
                  }}
                >
                  {DAYS_OF_WEEK.map((d) => (
                    <div
                      key={d}
                      style={{
                        fontSize: 10,
                        color: "#3abc88",
                        width: 28,
                        lineHeight: "14px",
                        height: 14,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {d}
                    </div>
                  ))}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(24, 1fr)",
                      gap: 2,
                      marginBottom: 4,
                    }}
                  >
                    {HEATMAP_DATA.flatMap((row, dayIdx) =>
                      row.map((count, hourIdx) => {
                        const intensity = count / maxHeat;
                        const cellKey = `cell-${DAYS_OF_WEEK[dayIdx]}-${hourIdx}`;
                        return (
                          <div
                            key={cellKey}
                            onMouseEnter={(e) => {
                              const rect =
                                e.currentTarget.getBoundingClientRect();
                              setHeatmapTooltip({
                                day: dayIdx,
                                hour: hourIdx,
                                count,
                                x: rect.left,
                                y: rect.top,
                              });
                            }}
                            onMouseLeave={() => setHeatmapTooltip(null)}
                            style={{
                              height: 14,
                              borderRadius: 2,
                              cursor: "default",
                              background: `rgba(58,188,136,${0.08 + intensity * 0.92})`,
                            }}
                          />
                        );
                      }),
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      paddingRight: 4,
                    }}
                  >
                    {[0, 6, 12, 18, 23].map((h) => (
                      <span key={h} style={{ fontSize: 9, color: "#3abc88" }}>
                        {h}:00
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              {heatmapTooltip && (
                <div
                  style={{
                    position: "fixed",
                    left: heatmapTooltip.x + 8,
                    top: heatmapTooltip.y - 30,
                    zIndex: 9999,
                    background: "#fff",
                    border: "1px solid #a8e8cc",
                    borderRadius: 6,
                    padding: "4px 10px",
                    fontSize: 11,
                    color: "#042318",
                    pointerEvents: "none",
                    whiteSpace: "nowrap",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }}
                >
                  {DAYS_OF_WEEK[heatmapTooltip.day]} {heatmapTooltip.hour}:00 —{" "}
                  {heatmapTooltip.count} mentions
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* RIGHT 35% */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            minWidth: 0,
          }}
        >
          {/* Profile card */}
          <Card>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: focusedBrandObj.color,
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
              <span style={{ fontWeight: 800, fontSize: 16, color: "#042318" }}>
                {focusedBrandObj.name}
              </span>
              <span
                style={{ fontSize: 11, color: "#3abc88", marginLeft: "auto" }}
              >
                {profile.website}
              </span>
            </div>
            <div style={{ fontSize: 11, color: "#3abc88", marginBottom: 10 }}>
              Founded {profile.founded}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 10,
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: focusedBrandObj.color,
                  lineHeight: 1,
                }}
              >
                {latestScore.toFixed(1)}
              </span>
              <div style={{ marginBottom: 4 }}>
                <div style={{ fontSize: 11, color: "#3abc88" }}>vs BrandX</div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: gap >= 0 ? "#0d6f47" : "#a32d2d",
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                  }}
                >
                  {gap >= 0 ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowDownRight size={14} />
                  )}
                  {gap >= 0 ? "+" : ""}
                  {gap.toFixed(1)} pts
                </div>
              </div>
            </div>
            <div style={{ height: 50 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={spark7}>
                  <Line
                    type="monotone"
                    dataKey="v"
                    stroke={focusedBrandObj.color}
                    strokeWidth={2}
                    dot={false}
                    animationDuration={600}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Strengths / Weaknesses */}
          <Card>
            <CardTitle>Strengths & Weaknesses</CardTitle>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                marginBottom: 10,
              }}
            >
              {profile.strengths.map((s) => (
                <div
                  key={s}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 6,
                    fontSize: 12,
                  }}
                >
                  <span
                    style={{ color: "#0d6f47", fontWeight: 700, flexShrink: 0 }}
                  >
                    ✓
                  </span>
                  <span style={{ color: "#042318" }}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {profile.weaknesses.map((w) => (
                <div
                  key={w}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 6,
                    fontSize: 12,
                  }}
                >
                  <span
                    style={{ color: "#a32d2d", fontWeight: 700, flexShrink: 0 }}
                  >
                    ✗
                  </span>
                  <span style={{ color: "#042318" }}>{w}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Campaigns */}
          <Card>
            <CardTitle>Recent Campaigns</CardTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {profile.campaigns.map((c) => (
                <div
                  key={c.name}
                  style={{
                    borderBottom: "1px solid #f0faf5",
                    paddingBottom: 8,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 12,
                      color: "#042318",
                      marginBottom: 3,
                    }}
                  >
                    {c.name}
                  </div>
                  <div
                    style={{ fontSize: 11, color: "#3abc88", marginBottom: 4 }}
                  >
                    {c.dates}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        fontSize: 11,
                        color: "#1f9e6e",
                      }}
                    >
                      <Users size={11} /> {c.reach} reach
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: c.impact >= 0 ? "#0d6f47" : "#a32d2d",
                      }}
                    >
                      {c.impact >= 0 ? "+" : ""}
                      {c.impact} pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* SWOT */}
          <Card>
            <CardTitle>SWOT Snapshot</CardTitle>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {(["S", "W", "O", "T"] as const).map((key) => {
                const labels = {
                  S: "Strengths",
                  W: "Weaknesses",
                  O: "Opportunities",
                  T: "Threats",
                };
                const colors = {
                  S: "#0d6f47",
                  W: "#a32d2d",
                  O: "#7a5c00",
                  T: "#3730a3",
                };
                const bgs = {
                  S: "#e0f7ee",
                  W: "#fde8e8",
                  O: "#fff8e0",
                  T: "#eef2ff",
                };
                return (
                  <div
                    key={key}
                    style={{
                      background: bgs[key],
                      borderRadius: 8,
                      padding: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: colors[key],
                        marginBottom: 6,
                      }}
                    >
                      {labels[key]}
                    </div>
                    {profile.swot[key].map((item) => (
                      <div
                        key={item}
                        style={{
                          fontSize: 10,
                          color: "#042318",
                          marginBottom: 3,
                          display: "flex",
                          gap: 4,
                        }}
                      >
                        <span style={{ color: colors[key], flexShrink: 0 }}>
                          •
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── PRICING PAGE ─────────────────────────────────────────────────────────────
export function PricingPage() {
  const [highlightedBrand, setHighlightedBrand] = useState<number | null>(null);
  const [priceDrop, setPriceDrop] = useState(5);
  const [compDrop, setCompDrop] = useState(5);

  const currentPrices = {
    brandx: 49.99,
    rivalA: 44.99,
    rivalB: 42.5,
    rivalC: 38.25,
  };
  const changes24h = { brandx: +0.3, rivalA: -1.2, rivalB: +2.1, rivalC: -3.4 };
  const ranges7d = {
    brandx: { min: 48.5, max: 51.2 },
    rivalA: { min: 42.1, max: 46.8 },
    rivalB: { min: 38.0, max: 49.99 },
    rivalC: { min: 36.0, max: 43.1 },
  };

  const priceCardKeys = ["brandx", "rivalA", "rivalB", "rivalC"] as const;

  const scatterData = BRANDS.map((b) => {
    const key = priceCardKeys[b.id - 1];
    const priceDeltas: number[] = [];
    const sentDeltas: number[] = [];
    for (let w = 0; w < 12; w++) {
      const wStart = w * 7;
      const wEnd = Math.min(wStart + 7, 89);
      const pStart = PRICES[wStart][key];
      const pEnd = PRICES[wEnd][key];
      const sStart =
        SENTIMENT_HISTORY[wStart][
          key === "brandx"
            ? "brandx"
            : key === "rivalA"
              ? "rivalA"
              : key === "rivalB"
                ? "rivalB"
                : "rivalC"
        ];
      const sEnd =
        SENTIMENT_HISTORY[wEnd][
          key === "brandx"
            ? "brandx"
            : key === "rivalA"
              ? "rivalA"
              : key === "rivalB"
                ? "rivalB"
                : "rivalC"
        ];
      priceDeltas.push(+(((pEnd - pStart) / pStart) * 100).toFixed(2));
      sentDeltas.push(+(sEnd - sStart).toFixed(2));
    }
    return priceDeltas.map((pd, i) => ({
      brand: b.name,
      color: b.color,
      priceDelta: pd,
      sentDelta: sentDeltas[i],
    }));
  });

  const getOpacity = (brandId: number) => {
    if (highlightedBrand === null) return 1;
    return highlightedBrand === brandId ? 1 : 0.2;
  };

  const renderCompResponse = () => {
    if (compDrop > 15) return "Match pricing";
    if (compDrop > 8) return "Hold — wait for market";
    return "Maintain premium positioning";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Top price cards */}
      <div style={{ display: "flex", gap: 16 }}>
        {BRANDS.slice(0, 3).map((b) => {
          const key = priceCardKeys[b.id - 1];
          const price = currentPrices[key];
          const chg = changes24h[key];
          const range = ranges7d[key];
          const rangeWidth = range.max - range.min;
          const currentPos = ((price - range.min) / rangeWidth) * 100;
          return (
            <Card
              key={b.id}
              style={{
                flex: 1,
                borderColor: b.isOwn ? "#3abc88" : "#a8e8cc",
                borderWidth: b.isOwn ? 2 : 1,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: b.color,
                    display: "inline-block",
                  }}
                />
                <span
                  style={{ fontWeight: 700, fontSize: 13, color: "#042318" }}
                >
                  {b.name}
                </span>
                {b.isOwn && (
                  <span
                    style={{
                      background: "#d6f5e7",
                      color: "#0d6f47",
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "1px 6px",
                      borderRadius: 99,
                      marginLeft: "auto",
                    }}
                  >
                    YOUR BRAND
                  </span>
                )}
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#042318",
                  marginBottom: 6,
                }}
              >
                ${price.toFixed(2)}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 12,
                  fontWeight: 600,
                  color: chg >= 0 ? "#0d6f47" : "#a32d2d",
                  marginBottom: 10,
                }}
              >
                {chg >= 0 ? (
                  <ArrowUpRight size={13} />
                ) : (
                  <ArrowDownRight size={13} />
                )}
                {chg >= 0 ? "+" : ""}
                {chg.toFixed(2)} ({((chg / price) * 100).toFixed(1)}%) 24h
              </div>
              <div style={{ marginBottom: 4 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 10,
                    color: "#3abc88",
                    marginBottom: 3,
                  }}
                >
                  <span>7d: ${range.min.toFixed(2)}</span>
                  <span>${range.max.toFixed(2)}</span>
                </div>
                <div
                  style={{
                    background: "#f0faf5",
                    borderRadius: 99,
                    height: 6,
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: `${Math.max(0, Math.min(100, currentPos))}%`,
                      top: -2,
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: b.color,
                      transform: "translateX(-50%)",
                      border: "2px solid #fff",
                    }}
                  />
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: 99,
                      background: `linear-gradient(90deg, ${b.color}30 0%, ${b.color} 100%)`,
                      opacity: 0.3,
                    }}
                  />
                </div>
              </div>
              <div style={{ fontSize: 10, color: "#3abc88", marginTop: 4 }}>
                Updated just now
              </div>
            </Card>
          );
        })}
        <Card style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 8,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#d4537e",
                display: "inline-block",
              }}
            />
            <span style={{ fontWeight: 700, fontSize: 13, color: "#042318" }}>
              Rival C
            </span>
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 800,
              color: "#042318",
              marginBottom: 6,
            }}
          >
            ${currentPrices.rivalC.toFixed(2)}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
              fontWeight: 600,
              color: "#a32d2d",
              marginBottom: 10,
            }}
          >
            <ArrowDownRight size={13} /> {changes24h.rivalC.toFixed(2)} (
            {((changes24h.rivalC / currentPrices.rivalC) * 100).toFixed(1)}%)
            24h
          </div>
          <div style={{ marginBottom: 4 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 10,
                color: "#3abc88",
                marginBottom: 3,
              }}
            >
              <span>7d: ${ranges7d.rivalC.min.toFixed(2)}</span>
              <span>${ranges7d.rivalC.max.toFixed(2)}</span>
            </div>
            <div
              style={{
                background: "#f0faf5",
                borderRadius: 99,
                height: 6,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "35%",
                  top: -2,
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#d4537e",
                  transform: "translateX(-50%)",
                  border: "2px solid #fff",
                }}
              />
            </div>
          </div>
          <div style={{ fontSize: 10, color: "#3abc88", marginTop: 4 }}>
            Updated just now
          </div>
        </Card>
      </div>

      {/* Main price chart */}
      <Card>
        <CardTitle>Price History — 90 Days</CardTitle>
        <div style={{ fontSize: 11, color: "#3abc88", marginBottom: 8 }}>
          Click a line to highlight it
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart
            data={PRICES}
            margin={{ top: 4, right: 16, bottom: 0, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e8f8f0" />
            <XAxis
              dataKey="day"
              tick={{ fill: "#3abc88", fontSize: 10 }}
              tickFormatter={(v) => (v % 15 === 0 ? `Day ${v}` : "")}
            />
            <YAxis
              domain={[34, 56]}
              tick={{ fill: "#3abc88", fontSize: 10 }}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            {BRANDS.map((b, i) => {
              const dk = priceCardKeys[i];
              return (
                <Line
                  key={b.id}
                  type="monotone"
                  dataKey={dk}
                  name={b.name}
                  stroke={b.color}
                  strokeWidth={highlightedBrand === b.id ? 3 : 2}
                  strokeOpacity={getOpacity(b.id)}
                  dot={false}
                  animationDuration={600}
                  onClick={() =>
                    setHighlightedBrand(highlightedBrand === b.id ? null : b.id)
                  }
                  style={{ cursor: "pointer" }}
                />
              );
            })}
            <Brush dataKey="day" height={20} stroke="#a8e8cc" fill="#f0faf5" />
          </LineChart>
        </ResponsiveContainer>
        <div
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            marginTop: 8,
          }}
        >
          {BRANDS.map((b) => (
            <button
              type="button"
              key={b.id}
              onClick={() =>
                setHighlightedBrand(highlightedBrand === b.id ? null : b.id)
              }
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                background: "none",
                border: "none",
                cursor: "pointer",
                opacity: getOpacity(b.id),
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 3,
                  borderRadius: 99,
                  background: b.color,
                  display: "inline-block",
                }}
              />
              <span style={{ color: "#042318" }}>{b.name}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Bottom two-column */}
      <div style={{ display: "flex", gap: 16 }}>
        {/* Scatter */}
        <Card style={{ flex: 1 }}>
          <CardTitle>Price vs Sentiment Correlation</CardTitle>
          <div style={{ position: "relative" }}>
            <ResponsiveContainer width="100%" height={280}>
              <ScatterChart
                margin={{ top: 16, right: 24, bottom: 16, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e8f8f0" />
                <XAxis
                  type="number"
                  dataKey="priceDelta"
                  name="Price Δ%"
                  domain={[-20, 20]}
                  tick={{ fill: "#3abc88", fontSize: 10 }}
                  tickFormatter={(v) => `${v}%`}
                  label={{
                    value: "Price Δ%",
                    position: "insideBottom",
                    offset: -10,
                    fill: "#3abc88",
                    fontSize: 10,
                  }}
                />
                <YAxis
                  type="number"
                  dataKey="sentDelta"
                  name="Sentiment Δ"
                  domain={[-10, 10]}
                  tick={{ fill: "#3abc88", fontSize: 10 }}
                  label={{
                    value: "Sentiment Δ",
                    angle: -90,
                    position: "insideLeft",
                    fill: "#3abc88",
                    fontSize: 10,
                  }}
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  contentStyle={{
                    border: "1px solid #a8e8cc",
                    borderRadius: 8,
                    fontSize: 11,
                  }}
                  formatter={(v: number, name: string) => [v.toFixed(2), name]}
                />
                {BRANDS.map((b, i) => (
                  <Scatter
                    key={b.id}
                    name={b.name}
                    data={scatterData[i]}
                    fill={b.color}
                    opacity={0.8}
                  />
                ))}
              </ScatterChart>
            </ResponsiveContainer>
            {/* Quadrant labels */}
            <div
              style={{
                position: "absolute",
                top: 20,
                right: 30,
                fontSize: 10,
                color: "#0d6f47",
                fontWeight: 700,
                pointerEvents: "none",
              }}
            >
              Sweet Spot ↗
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 30,
                left: 40,
                fontSize: 10,
                color: "#a32d2d",
                fontWeight: 700,
                pointerEvents: "none",
              }}
            >
              Cheap but Unloved ↙
            </div>
            <div
              style={{
                position: "absolute",
                top: 20,
                left: 40,
                fontSize: 10,
                color: "#5579d8",
                fontWeight: 700,
                pointerEvents: "none",
              }}
            >
              Premium Justified ↖
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 30,
                right: 30,
                fontSize: 10,
                color: "#e24b4a",
                fontWeight: 700,
                pointerEvents: "none",
              }}
            >
              Danger Zone ↘
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              marginTop: 4,
            }}
          >
            {BRANDS.map((b) => (
              <div
                key={b.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 11,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: b.color,
                    display: "inline-block",
                  }}
                />
                <span style={{ color: "#042318" }}>{b.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Recommendation */}
        <Card
          style={{
            flex: 1,
            background: "linear-gradient(135deg, #e0f7ee 0%, #f0faf5 100%)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "#3abc88",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Bot size={18} style={{ color: "#fff" }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#042318" }}>
                AI Pricing Recommendation
              </div>
              <div style={{ fontSize: 10, color: "#3abc88" }}>
                Based on 90-day correlation analysis
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: 12,
              marginBottom: 12,
              border: "1px solid #a8e8cc",
            }}
          >
            <div
              style={{
                fontWeight: 700,
                fontSize: 14,
                color: "#042318",
                marginBottom: 8,
              }}
            >
              Hold at $49.99 — Sentiment Premium
            </div>
            {[
              "Current sentiment score 78.4 is 7.1 points above market average",
              "Price drop risk: -5% price → -2.3 sentiment points based on 90-day correlation",
              "Rival C declining — opportunity to capture market share at current pricing",
            ].map((b) => (
              <div
                key={b}
                style={{
                  display: "flex",
                  gap: 6,
                  fontSize: 12,
                  marginBottom: 6,
                  color: "#042318",
                }}
              >
                <span style={{ color: "#3abc88", flexShrink: 0 }}>•</span>
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 14 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11,
                marginBottom: 5,
                color: "#042318",
                fontWeight: 600,
              }}
            >
              <span>Confidence</span>
              <span>84%</span>
            </div>
            <div
              style={{
                background: "#d6f5e7",
                borderRadius: 99,
                height: 8,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "84%",
                  background: "#3abc88",
                  height: "100%",
                  borderRadius: 99,
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <button
              type="button"
              data-ocid="pricing.apply_button"
              style={{
                flex: 1,
                background: "#3abc88",
                color: "#fff",
                border: "none",
                borderRadius: 7,
                padding: "9px 12px",
                cursor: "pointer",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              Apply Recommendation
            </button>
            <button
              type="button"
              data-ocid="pricing.scenarios_button"
              style={{
                flex: 1,
                background: "transparent",
                color: "#3abc88",
                border: "1px solid #3abc88",
                borderRadius: 7,
                padding: "9px 12px",
                cursor: "pointer",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              Explore Scenarios
            </button>
          </div>

          <div style={{ borderTop: "1px solid #a8e8cc", paddingTop: 12 }}>
            <div
              style={{
                fontWeight: 700,
                fontSize: 12,
                color: "#042318",
                marginBottom: 12,
              }}
            >
              Scenario Simulator
            </div>
            <div style={{ marginBottom: 12 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                  color: "#042318",
                  marginBottom: 5,
                }}
              >
                <span>
                  If we drop price by{" "}
                  <strong style={{ color: "#3abc88" }}>{priceDrop}%</strong>
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                value={priceDrop}
                onChange={(e) => setPriceDrop(Number(e.target.value))}
                style={{
                  width: "100%",
                  accentColor: "#3abc88",
                  marginBottom: 6,
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  background: "#fde8e8",
                  color: "#a32d2d",
                  borderRadius: 6,
                  padding: "5px 10px",
                  fontWeight: 600,
                }}
              >
                Predicted sentiment impact: {(-(priceDrop * 0.46)).toFixed(1)}{" "}
                points
              </div>
            </div>
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                  color: "#042318",
                  marginBottom: 5,
                }}
              >
                <span>
                  If competitor drops by{" "}
                  <strong style={{ color: "#3abc88" }}>{compDrop}%</strong>
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                value={compDrop}
                onChange={(e) => setCompDrop(Number(e.target.value))}
                style={{
                  width: "100%",
                  accentColor: "#3abc88",
                  marginBottom: 6,
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  background: "#e0f7ee",
                  color: "#0d6f47",
                  borderRadius: 6,
                  padding: "5px 10px",
                  fontWeight: 600,
                }}
              >
                Recommended response: {renderCompResponse()}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── ALERTS PAGE ──────────────────────────────────────────────────────────────
export function AlertsPage({
  alerts: initialAlerts,
}: { alerts: typeof ALERTS_DATA }) {
  const [alerts, setAlerts] = useState(() => {
    try {
      const saved = localStorage.getItem("sentientedge_alert_states");
      if (saved) {
        const states: Record<number, boolean> = JSON.parse(saved);
        return initialAlerts.map((a) => ({
          ...a,
          resolved: a.id in states ? states[a.id] : a.resolved,
        }));
      }
    } catch {
      /* ignore */
    }
    return initialAlerts;
  });

  const [filterSeverity, setFilterSeverity] = useState("All");
  const [showResolved, setShowResolved] = useState(false);

  const [alertSettings, setAlertSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("sentientedge_alert_settings");
      if (saved) return JSON.parse(saved);
    } catch {
      /* ignore */
    }
    return {
      sentimentDrop: 20,
      mentionSpike: 50,
      priceChange: 10,
      inApp: true,
      email: false,
      slack: false,
      quietFrom: "22:00",
      quietTo: "08:00",
    };
  });
  const [saveMsg, setSaveMsg] = useState(false);

  const saveSettings = () => {
    localStorage.setItem(
      "sentientedge_alert_settings",
      JSON.stringify(alertSettings),
    );
    setSaveMsg(true);
    setTimeout(() => setSaveMsg(false), 2000);
  };

  const markResolved = (id: number) => {
    const updated = alerts.map((a) =>
      a.id === id ? { ...a, resolved: true } : a,
    );
    setAlerts(updated);
    const states: Record<number, boolean> = {};
    for (const a of updated) {
      states[a.id] = a.resolved;
    }
    localStorage.setItem("sentientedge_alert_states", JSON.stringify(states));
  };

  const filtered = alerts.filter((a) => {
    if (filterSeverity !== "All" && a.severity !== filterSeverity) return false;
    if (!showResolved && a.resolved) return false;
    return true;
  });

  const severityIcon = (s: string) => {
    if (s === "Critical")
      return <AlertTriangle size={14} style={{ color: "#fff" }} />;
    if (s === "Warning")
      return <AlertCircle size={14} style={{ color: "#fff" }} />;
    if (s === "Opportunity")
      return <TrendingUp size={14} style={{ color: "#fff" }} />;
    return <Info size={14} style={{ color: "#fff" }} />;
  };

  const resolvedCount = alerts.filter((a) => a.resolved).length;

  const pillStyle = (active: boolean) => ({
    padding: "5px 14px",
    borderRadius: 99,
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 600,
    border: "1px solid #a8e8cc",
    background: active ? "#3abc88" : "transparent",
    color: active ? "#fff" : "#3abc88",
    transition: "all 0.15s ease",
  });

  const ToggleSwitch = ({
    checked,
    onChange,
  }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") onChange(!checked);
      }}
      style={{
        width: 36,
        height: 20,
        borderRadius: 99,
        background: checked ? "#3abc88" : "#d6f5e7",
        cursor: "pointer",
        position: "relative",
        transition: "background 0.2s",
        flexShrink: 0,
        border: "none",
        padding: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 3,
          left: checked ? 18 : 3,
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "#fff",
          transition: "left 0.2s",
          boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
        }}
      />
    </button>
  );

  return (
    <div style={{ display: "flex", gap: 20 }}>
      {/* Main */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Filter bar */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #a8e8cc",
            borderRadius: 10,
            padding: "12px 16px",
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}
        >
          {["All", "Critical", "Warning", "Opportunity", "Info"].map((s) => (
            <button
              key={s}
              type="button"
              style={pillStyle(filterSeverity === s)}
              onClick={() => setFilterSeverity(s)}
              data-ocid={`alerts.filter.${s.toLowerCase()}`}
            >
              {s}
            </button>
          ))}
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 12, color: "#042318", fontWeight: 600 }}>
              Show resolved
            </span>
            <ToggleSwitch checked={showResolved} onChange={setShowResolved} />
          </div>
        </div>

        {/* Alert list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.length === 0 && (
            <div
              data-ocid="alerts.empty_state"
              style={{
                padding: 40,
                textAlign: "center",
                color: "#3abc88",
                background: "#fff",
                borderRadius: 10,
                border: "1px solid #a8e8cc",
              }}
            >
              No alerts match your current filters.
            </div>
          )}
          {filtered.map((alert, idx) => {
            const sc = SEVERITY_COLORS[alert.severity] || SEVERITY_COLORS.Info;
            const timeStr =
              alert.minutesAgo < 60
                ? `${alert.minutesAgo}m ago`
                : `${Math.floor(alert.minutesAgo / 60)}h ago`;
            return (
              <div
                key={alert.id}
                data-ocid={`alerts.item.${idx + 1}`}
                style={{
                  background: "#fff",
                  border: "1px solid #a8e8cc",
                  borderRadius: 10,
                  overflow: "hidden",
                  display: "flex",
                  opacity: alert.resolved ? 0.65 : 1,
                }}
              >
                <div
                  style={{ width: 4, background: sc.border, flexShrink: 0 }}
                />
                <div
                  style={{
                    flex: 1,
                    padding: "12px 14px",
                    display: "flex",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: sc.border,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    {severityIcon(alert.severity)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 3,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: 13,
                          color: "#042318",
                          textDecoration: alert.resolved
                            ? "line-through"
                            : "none",
                        }}
                      >
                        {alert.title}
                      </span>
                      {alert.resolved && (
                        <span
                          style={{
                            background: "#e0f7ee",
                            color: "#0d6f47",
                            fontSize: 10,
                            fontWeight: 700,
                            padding: "1px 8px",
                            borderRadius: 99,
                          }}
                        >
                          ✓ Resolved
                        </span>
                      )}
                      <span
                        style={{
                          marginLeft: "auto",
                          fontSize: 11,
                          color: "#3abc88",
                        }}
                      >
                        {timeStr}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#3abc88",
                        marginBottom: 8,
                        lineHeight: 1.5,
                      }}
                    >
                      {alert.description}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 6,
                        flexWrap: "wrap",
                        marginBottom: 8,
                      }}
                    >
                      {[alert.brand, alert.platform, alert.type].map((tag) => (
                        <span
                          key={tag}
                          style={{
                            background: "#d6f5e7",
                            color: "#0d5a3c",
                            fontSize: 10,
                            fontWeight: 600,
                            padding: "2px 8px",
                            borderRadius: 99,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {!alert.resolved && (
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          type="button"
                          style={{
                            fontSize: 11,
                            padding: "4px 12px",
                            borderRadius: 6,
                            border: "1px solid #a8e8cc",
                            background: "transparent",
                            color: "#042318",
                            cursor: "pointer",
                          }}
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          data-ocid={`alerts.resolve.${idx + 1}`}
                          onClick={() => markResolved(alert.id)}
                          style={{
                            fontSize: 11,
                            padding: "4px 12px",
                            borderRadius: 6,
                            border: "1px solid #3abc88",
                            background: "transparent",
                            color: "#3abc88",
                            cursor: "pointer",
                            fontWeight: 600,
                          }}
                        >
                          Mark Resolved
                        </button>
                        <button
                          type="button"
                          style={{
                            fontSize: 11,
                            padding: "4px 12px",
                            borderRadius: 6,
                            border: "1px solid #e8a020",
                            background: "transparent",
                            color: "#7a5c00",
                            cursor: "pointer",
                          }}
                        >
                          Snooze 1h
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom stats */}
        <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
          <Card style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 11,
                color: "#1f9e6e",
                fontWeight: 700,
                marginBottom: 6,
              }}
            >
              ALERTS TODAY
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#042318" }}>
              {alerts.length}
            </div>
          </Card>
          <Card style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 11,
                color: "#1f9e6e",
                fontWeight: 700,
                marginBottom: 6,
              }}
            >
              AVG RESPONSE TIME
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#042318" }}>
              14 <span style={{ fontSize: 14, fontWeight: 400 }}>min</span>
            </div>
          </Card>
          <Card style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 11,
                color: "#1f9e6e",
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              RESOLUTION RATE
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 60, height: 60 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { v: resolvedCount },
                        { v: alerts.length - resolvedCount },
                      ]}
                      dataKey="v"
                      cx="50%"
                      cy="50%"
                      innerRadius={18}
                      outerRadius={28}
                      animationDuration={600}
                    >
                      <Cell fill="#3abc88" />
                      <Cell fill="#f0faf5" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#042318" }}>
                {Math.round((resolvedCount / alerts.length) * 100)}%
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Settings sidebar */}
      <div style={{ width: 300, flexShrink: 0 }}>
        <Card style={{ position: "sticky", top: 0 }}>
          <CardTitle>Alert Settings</CardTitle>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              marginBottom: 16,
            }}
          >
            {[
              {
                label: "Sentiment Drop Alert",
                key: "sentimentDrop" as const,
                min: 5,
                max: 50,
                unit: "%",
              },
              {
                label: "Mention Spike Alert",
                key: "mentionSpike" as const,
                min: 10,
                max: 200,
                unit: "%",
              },
              {
                label: "Price Change Alert",
                key: "priceChange" as const,
                min: 1,
                max: 30,
                unit: "%",
              },
            ].map(({ label, key, min, max, unit }) => (
              <div key={key}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 12,
                    color: "#042318",
                    fontWeight: 600,
                    marginBottom: 5,
                  }}
                >
                  <span>{label}</span>
                  <span style={{ color: "#3abc88" }}>
                    {alertSettings[key]}
                    {unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={min}
                  max={max}
                  value={alertSettings[key]}
                  onChange={(e) =>
                    setAlertSettings((p: typeof alertSettings) => ({
                      ...p,
                      [key]: Number(e.target.value),
                    }))
                  }
                  style={{ width: "100%", accentColor: "#3abc88" }}
                />
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 14 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#042318",
                marginBottom: 8,
              }}
            >
              Delivery Channels
            </div>
            {(["inApp", "email", "slack"] as const).map((ch) => (
              <div
                key={ch}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: "#042318",
                    textTransform: "capitalize",
                  }}
                >
                  {ch === "inApp"
                    ? "In-app"
                    : ch.charAt(0).toUpperCase() + ch.slice(1)}
                </span>
                <ToggleSwitch
                  checked={alertSettings[ch]}
                  onChange={(v) =>
                    setAlertSettings((p: typeof alertSettings) => ({
                      ...p,
                      [ch]: v,
                    }))
                  }
                />
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 16 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#042318",
                marginBottom: 8,
              }}
            >
              Quiet Hours
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="time"
                value={alertSettings.quietFrom}
                onChange={(e) =>
                  setAlertSettings((p: typeof alertSettings) => ({
                    ...p,
                    quietFrom: e.target.value,
                  }))
                }
                style={{
                  flex: 1,
                  border: "1px solid #a8e8cc",
                  borderRadius: 6,
                  padding: "4px 8px",
                  fontSize: 12,
                  color: "#042318",
                }}
              />
              <span style={{ fontSize: 11, color: "#3abc88" }}>to</span>
              <input
                type="time"
                value={alertSettings.quietTo}
                onChange={(e) =>
                  setAlertSettings((p: typeof alertSettings) => ({
                    ...p,
                    quietTo: e.target.value,
                  }))
                }
                style={{
                  flex: 1,
                  border: "1px solid #a8e8cc",
                  borderRadius: 6,
                  padding: "4px 8px",
                  fontSize: 12,
                  color: "#042318",
                }}
              />
            </div>
          </div>

          <button
            type="button"
            data-ocid="alerts.settings.save_button"
            onClick={saveSettings}
            style={{
              width: "100%",
              background: saveMsg ? "#0d6f47" : "#3abc88",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "10px",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 13,
              transition: "background 0.2s",
            }}
          >
            {saveMsg ? "✓ Saved!" : "Save Settings"}
          </button>
        </Card>
      </div>
    </div>
  );
}

// ─── REPORTS PAGE ─────────────────────────────────────────────────────────────
export function ReportsPage() {
  const REPORT_TYPES = [
    "Executive Summary",
    "Full Analysis",
    "Competitor Focus",
    "Pricing Report",
    "Crisis Report",
  ];
  const METRICS = [
    "Sentiment Trend",
    "Platform Breakdown",
    "Competitor Analysis",
    "Price History",
    "Alert Summary",
    "Keyword Cloud",
    "Emotion Profile",
    "Share of Voice",
  ];

  const [reportType, setReportType] = useState("Executive Summary");
  const [dateRange, setDateRange] = useState({
    start: "2026-03-01",
    end: "2026-03-31",
  });
  const [selectedBrands, setSelectedBrands] = useState(
    new Set(BRANDS.map((b) => b.id)),
  );
  const [selectedMetrics, setSelectedMetrics] = useState(new Set(METRICS));
  const [format, setFormat] = useState("PDF");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2000);
  };

  const toggleBrand = (id: number) => {
    const next = new Set(selectedBrands);
    if (next.has(id)) {
      if (next.size > 1) next.delete(id);
    } else next.add(id);
    setSelectedBrands(next);
  };

  const toggleMetric = (m: string) => {
    const next = new Set(selectedMetrics);
    if (next.has(m)) {
      if (next.size > 1) next.delete(m);
    } else next.add(m);
    setSelectedMetrics(next);
  };

  const SCHEDULED = [
    {
      name: "Weekly Executive Summary",
      freq: "Weekly",
      lastSent: "Apr 14, 2026",
      nextSend: "Apr 21, 2026",
    },
    {
      name: "Monthly Full Analysis",
      freq: "Monthly",
      lastSent: "Mar 31, 2026",
      nextSend: "Apr 30, 2026",
    },
    {
      name: "Competitor Focus Report",
      freq: "Bi-weekly",
      lastSent: "Apr 7, 2026",
      nextSend: "Apr 21, 2026",
    },
  ];

  const previewData = SENTIMENT_HISTORY.slice(-15).map((d) => ({
    v: d.brandx,
  }));
  const estPages = Math.round(selectedMetrics.size * 1.5);

  return (
    <div style={{ display: "flex", gap: 20 }}>
      {/* Left builder panel */}
      <Card
        style={{
          flex: "0 0 44%",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 15, color: "#042318" }}>
          Report Builder
        </div>

        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#1f9e6e",
              marginBottom: 8,
            }}
          >
            Report Type
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {REPORT_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setReportType(t)}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") setReportType(t);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 12px",
                  borderRadius: 8,
                  cursor: "pointer",
                  border: `1px solid ${reportType === t ? "#3abc88" : "#a8e8cc"}`,
                  background: reportType === t ? "#d6f5e7" : "#fff",
                  transition: "all 0.15s",
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    border: `2px solid ${reportType === t ? "#3abc88" : "#a8e8cc"}`,
                    background: reportType === t ? "#3abc88" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {reportType === t && (
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#fff",
                      }}
                    />
                  )}
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: reportType === t ? 700 : 400,
                    color: "#042318",
                  }}
                >
                  {t}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#1f9e6e",
              marginBottom: 8,
            }}
          >
            Date Range
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) =>
                setDateRange((p) => ({ ...p, start: e.target.value }))
              }
              style={{
                flex: 1,
                border: "1px solid #a8e8cc",
                borderRadius: 6,
                padding: "6px 10px",
                fontSize: 12,
                color: "#042318",
              }}
            />
            <span
              style={{
                fontSize: 11,
                color: "#3abc88",
                display: "flex",
                alignItems: "center",
              }}
            >
              to
            </span>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) =>
                setDateRange((p) => ({ ...p, end: e.target.value }))
              }
              style={{
                flex: 1,
                border: "1px solid #a8e8cc",
                borderRadius: 6,
                padding: "6px 10px",
                fontSize: 12,
                color: "#042318",
              }}
            />
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#1f9e6e",
              marginBottom: 8,
            }}
          >
            Include Brands
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {BRANDS.map((b) => (
              <button
                type="button"
                key={b.id}
                onClick={() => toggleBrand(b.id)}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") toggleBrand(b.id);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  padding: 0,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    border: `2px solid ${selectedBrands.has(b.id) ? "#3abc88" : "#a8e8cc"}`,
                    background: selectedBrands.has(b.id)
                      ? "#3abc88"
                      : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {selectedBrands.has(b.id) && (
                    <span
                      style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}
                    >
                      ✓
                    </span>
                  )}
                </div>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: b.color,
                    display: "inline-block",
                  }}
                />
                <span style={{ fontSize: 12, color: "#042318" }}>{b.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#1f9e6e",
              marginBottom: 8,
            }}
          >
            Include Sections
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}
          >
            {METRICS.map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => toggleMetric(m)}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") toggleMetric(m);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  padding: 0,
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    border: `2px solid ${selectedMetrics.has(m) ? "#3abc88" : "#a8e8cc"}`,
                    background: selectedMetrics.has(m)
                      ? "#3abc88"
                      : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {selectedMetrics.has(m) && (
                    <span
                      style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}
                    >
                      ✓
                    </span>
                  )}
                </div>
                <span style={{ fontSize: 11, color: "#042318" }}>{m}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#1f9e6e",
              marginBottom: 8,
            }}
          >
            Export Format
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["PDF", "CSV", "PPTX"].map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => setFormat(f)}
                style={{
                  flex: 1,
                  padding: "8px",
                  borderRadius: 8,
                  border: `1px solid ${format === f ? "#3abc88" : "#a8e8cc"}`,
                  background: format === f ? "#3abc88" : "transparent",
                  color: format === f ? "#fff" : "#042318",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: 12,
                  transition: "all 0.15s",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {generated && (
          <div
            style={{
              background: "#e0f7ee",
              border: "1px solid #3abc88",
              borderRadius: 8,
              padding: "10px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: "#0d6f47" }}>
              ✓ Report Ready!
            </span>
            <button
              type="button"
              data-ocid="reports.download_button"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                background: "#3abc88",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                padding: "5px 12px",
                cursor: "pointer",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              <Download size={12} /> Download
            </button>
          </div>
        )}

        <button
          type="button"
          data-ocid="reports.generate_button"
          onClick={generate}
          disabled={generating}
          style={{
            width: "100%",
            background: generating ? "#a8e8cc" : "#3abc88",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "11px",
            cursor: generating ? "not-allowed" : "pointer",
            fontWeight: 700,
            fontSize: 13,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {generating ? (
            <>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ animation: "spin 1s linear infinite" }}
                aria-label="Loading spinner"
              >
                <title>Loading spinner</title>
                <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity={0.25} />
                <path d="M21 12a9 9 0 01-9-9" />
              </svg>
              Generating...
            </>
          ) : (
            "Generate Report"
          )}
        </button>
      </Card>

      {/* Right preview panel */}
      <div
        style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}
      >
        <Card>
          <div
            style={{
              fontWeight: 800,
              fontSize: 15,
              color: "#042318",
              marginBottom: 12,
            }}
          >
            Report Preview
          </div>
          <div
            style={{
              background: "#f0faf5",
              border: "1px solid #a8e8cc",
              borderRadius: 8,
              padding: 16,
            }}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: 16,
                color: "#042318",
                marginBottom: 6,
              }}
            >
              {reportType}
            </div>
            <div style={{ fontSize: 12, color: "#3abc88", marginBottom: 10 }}>
              {dateRange.start} — {dateRange.end}
            </div>
            <div style={{ fontSize: 12, color: "#042318", marginBottom: 10 }}>
              Includes: <strong>{selectedMetrics.size}</strong> sections ·{" "}
              <strong>{selectedBrands.size}</strong> brands ·{" "}
              <strong>{format}</strong>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
                marginBottom: 14,
              }}
            >
              {Array.from(selectedMetrics).map((m) => (
                <div
                  key={m}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    color: "#042318",
                  }}
                >
                  <CheckCircle size={12} style={{ color: "#3abc88" }} /> {m}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: "#3abc88", marginBottom: 10 }}>
              Estimated: ~{estPages} pages
            </div>
            <div style={{ height: 80 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={previewData}
                  margin={{ top: 4, right: 4, bottom: 4, left: 4 }}
                >
                  <Line
                    type="monotone"
                    dataKey="v"
                    stroke="#3abc88"
                    strokeWidth={2}
                    dot={false}
                    animationDuration={600}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        <Card>
          <div
            style={{
              fontWeight: 800,
              fontSize: 14,
              color: "#042318",
              marginBottom: 12,
            }}
          >
            Scheduled Reports
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {SCHEDULED.map((s, i) => (
              <div
                key={s.name}
                data-ocid={`reports.scheduled.item.${i + 1}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 12px",
                  background: "#f0faf5",
                  borderRadius: 8,
                  border: "1px solid #a8e8cc",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 12,
                      color: "#042318",
                      marginBottom: 3,
                    }}
                  >
                    {s.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#3abc88" }}>
                    Last: {s.lastSent} · Next: {s.nextSend}
                  </div>
                </div>
                <span
                  style={{
                    background: "#d6f5e7",
                    color: "#0d5a3c",
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 99,
                    flexShrink: 0,
                  }}
                >
                  {s.freq}
                </span>
                <button
                  type="button"
                  style={{
                    background: "transparent",
                    border: "1px solid #a8e8cc",
                    borderRadius: 6,
                    padding: "4px 8px",
                    cursor: "pointer",
                    fontSize: 11,
                    color: "#3abc88",
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  style={{
                    background: "transparent",
                    border: "1px solid #fde8e8",
                    borderRadius: 6,
                    padding: "4px 8px",
                    cursor: "pointer",
                    fontSize: 11,
                    color: "#a32d2d",
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── AI INSIGHTS PAGE ─────────────────────────────────────────────────────────
type AIMessage = {
  id: number;
  role: "user" | "ai";
  text: string;
  callouts?: { label: string; value: string }[];
  bullets?: string[];
  hasSparkline?: boolean;
};

function getAIResponse(input: string): AIMessage {
  const lower = input.toLowerCase();
  let text = "";
  let callouts: { label: string; value: string }[] = [];
  let bullets: string[] = [];
  let hasSparkline = false;

  if (lower.includes("price") || lower.includes("pricing")) {
    text =
      "Based on 90-day pricing data, BrandX maintains premium positioning at $49.99. Rival C has dropped 27% from $52 to $38, creating market pressure. Recommendation: hold current pricing — your sentiment premium of +7.1 points justifies the price gap.";
    callouts = [
      { label: "Sentiment Premium", value: "+7.1 pts above market average" },
    ];
    bullets = [
      "BrandX holds $49.99 — stable over 90 days",
      "Rival C price -27% = declining quality perception",
      "Rival A at $44.99: competitive but no sentiment advantage",
    ];
  } else if (lower.includes("competitor") || lower.includes("rival")) {
    text =
      "Rival C shows the highest vulnerability — sentiment down 11 points over 90 days with declining price elasticity. Rival A is stable but losing share of voice. Rival B's volatility creates opportunity windows every 2-3 weeks.";
    callouts = [
      { label: "Most Vulnerable", value: "Rival C — down 11 pts in 90 days" },
    ];
    bullets = [
      "Rival C recall event accelerating decline",
      "Rival A SOV dropping -3% MoM",
      "Rival B price volatility alienating loyal buyers",
    ];
    hasSparkline = true;
  } else if (lower.includes("crisis")) {
    text =
      "No active crisis detected. Crisis risk is currently LOW. Historical data shows BrandX has maintained sub-2% negative sentiment spikes. If crisis emerges, recommend: immediate response within 4 hours, acknowledge on Twitter first, Instagram second.";
    callouts = [
      {
        label: "Crisis Risk Level",
        value: "LOW — No critical triggers active",
      },
    ];
    bullets = [
      "Crisis response playbook: 4-hour golden window",
      "Twitter-first strategy reduces amplification by 34%",
      "Pre-approved response templates ready to deploy",
    ];
  } else if (
    lower.includes("drop") ||
    lower.includes("decline") ||
    lower.includes("fell")
  ) {
    text =
      "The sentiment dip you are referencing occurred around days 65-70 in the 90-day window. Primary cause: shipping delay complaints on Reddit (+42% negative mentions). Recovery took 8 days. Current trajectory is positive.";
    callouts = [
      { label: "Root Cause", value: "Shipping delays — Reddit +42% negative" },
    ];
    bullets = [
      "Days 65-70: Reddit shipping thread went viral",
      "8-day recovery — faster than 90-day avg (12 days)",
      "Current trajectory: +0.3 pts/day and improving",
    ];
    hasSparkline = true;
  } else if (lower.includes("instagram")) {
    text =
      "Instagram shows 28% negative sentiment for BrandX, higher than other platforms. Primary drivers: delivery complaint posts and influencer comparison content. Recommended action: engage micro-influencers in the 10K-100K follower range for authentic positive content.";
    callouts = [
      {
        label: "Instagram Sentiment",
        value: "28% negative — highest of all platforms",
      },
    ];
    bullets = [
      "Delivery complaints: 14% of Instagram negatives",
      "Influencer comparison posts: 9% driving negatives",
      "Micro-influencer strategy: 3-4x engagement vs macro",
    ];
  } else {
    text =
      "I have analyzed the latest data across all 4 brands, 5 platforms, and 90 days of historical records. BrandX is performing above category average with 78.4 sentiment score. Key opportunity: Rival C vulnerability + stable pricing = ideal conditions for market share capture.";
    callouts = [
      { label: "BrandX Score", value: "78.4 — +7.1 pts above category avg" },
    ];
    bullets = [
      "Share of voice at 42% — category leader",
      "Rival C losing ground: -11 pts sentiment trend",
      "Recommended: activate capture campaign within 14 days",
    ];
    hasSparkline = true;
  }
  return { id: Date.now(), role: "ai", text, callouts, bullets, hasSparkline };
}

export function AIInsightsPage() {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 1,
      role: "user",
      text: "What is driving the positive sentiment spike for BrandX today?",
    },
    {
      id: 2,
      role: "ai",
      text: "Based on the last 24 hours of data, BrandX sentiment jumped 3.2 points primarily driven by the new feature launch on Twitter. Community response is overwhelmingly positive, with hashtag #BrandXLaunch trending in 3 regions.",
      callouts: [
        {
          label: "Key driver",
          value: "New feature launch on Twitter (+8.4 pts)",
        },
      ],
      bullets: [
        "Twitter mentions up 34% in the last 6 hours",
        "Hashtag #BrandXLaunch trending in 3 regions",
        "Customer support satisfaction keywords increased by 22%",
      ],
      hasSparkline: true,
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const SUGGESTED = [
    "Why did our score drop at 3AM?",
    "Which competitor is most vulnerable?",
    "Write a crisis response for Rival C recall",
    "Recommend pricing for this weekend",
    "What's driving Instagram negativity?",
    "Summarize this week vs last week",
  ];

  const HISTORY = [
    { title: "BrandX April Summary", date: "Apr 18, 2026" },
    { title: "Competitor Deep Dive", date: "Apr 15, 2026" },
    { title: "Pricing Strategy Review", date: "Apr 10, 2026" },
  ];

  const sparkData = SENTIMENT_HISTORY.slice(-10).map((d) => ({ v: d.brandx }));

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) return;
    const userMsg: AIMessage = {
      id: Date.now(),
      role: "user",
      text: text.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);
    setTimeout(() => {
      const aiResp = getAIResponse(text);
      setMessages((prev) => [...prev, aiResp]);
      setIsTyping(false);
      setTimeout(
        () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }),
        50,
      );
    }, 1500);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div
      style={{
        display: "flex",
        height: "calc(100vh - 120px)",
        gap: 0,
        background: "#fff",
        borderRadius: 12,
        border: "1px solid #a8e8cc",
        overflow: "hidden",
      }}
    >
      {/* Left sidebar */}
      <div
        style={{
          width: 240,
          flexShrink: 0,
          borderRight: "1px solid #a8e8cc",
          padding: 16,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#1f9e6e",
              marginBottom: 10,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Context Loaded
          </div>
          {[
            "24h sentiment data",
            "Competitor matrix",
            "Pricing data (90 days)",
            "500 recent mentions",
            "Alert history",
          ].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <CheckCircle
                size={14}
                style={{ color: "#3abc88", flexShrink: 0 }}
              />
              <span style={{ fontSize: 12, color: "#042318" }}>{item}</span>
            </div>
          ))}
        </div>

        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#1f9e6e",
              marginBottom: 10,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Suggested Questions
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {SUGGESTED.map((q) => (
              <button
                key={q}
                type="button"
                data-ocid="ai.suggested_question"
                onClick={() => sendMessage(q)}
                style={{
                  padding: "7px 10px",
                  background: "#d6f5e7",
                  color: "#042318",
                  border: "1px solid #a8e8cc",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontSize: 11,
                  textAlign: "left",
                  lineHeight: 1.4,
                  transition: "all 0.15s",
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "#3abc88";
                  (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "#d6f5e7";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#042318";
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#1f9e6e",
              marginBottom: 10,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Conversation History
          </div>
          {HISTORY.map((h) => (
            <div
              key={h.title}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
                marginBottom: 10,
                cursor: "pointer",
                padding: "6px 8px",
                borderRadius: 8,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background =
                  "#f0faf5";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background =
                  "transparent";
              }}
            >
              <MessageCircle
                size={14}
                style={{ color: "#3abc88", flexShrink: 0, marginTop: 2 }}
              />
              <div>
                <div
                  style={{ fontSize: 12, fontWeight: 700, color: "#042318" }}
                >
                  {h.title}
                </div>
                <div style={{ fontSize: 10, color: "#3abc88" }}>{h.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main chat */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                display: "flex",
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
                alignItems: "flex-start",
                gap: 10,
              }}
            >
              {msg.role === "ai" && (
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#d6f5e7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Bot size={16} style={{ color: "#3abc88" }} />
                </div>
              )}
              <div
                style={{
                  maxWidth: msg.role === "user" ? "70%" : "80%",
                  background: msg.role === "user" ? "#3abc88" : "#fff",
                  color: msg.role === "user" ? "#fff" : "#042318",
                  borderRadius:
                    msg.role === "user"
                      ? "16px 4px 16px 16px"
                      : "4px 16px 16px 16px",
                  padding: "12px 16px",
                  border: msg.role === "ai" ? "1px solid #a8e8cc" : "none",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}
              >
                {msg.role === "ai" && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: 12,
                        color: "#042318",
                      }}
                    >
                      SentientEdge AI
                    </span>
                    <span style={{ fontSize: 10, color: "#3abc88" }}>
                      Powered by brand intelligence
                    </span>
                  </div>
                )}
                <div style={{ fontSize: 13, lineHeight: 1.6 }}>{msg.text}</div>
                {msg.callouts?.map((c) => (
                  <div
                    key={c.label}
                    style={{
                      marginTop: 10,
                      background: "#e0f7ee",
                      borderLeft: "3px solid #3abc88",
                      padding: "8px 12px",
                      borderRadius: "0 6px 6px 0",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#1f9e6e",
                      }}
                    >
                      {c.label}:{" "}
                    </span>
                    <span style={{ fontSize: 11, color: "#042318" }}>
                      {c.value}
                    </span>
                  </div>
                ))}
                {msg.bullets && (
                  <ul
                    style={{
                      margin: "10px 0 0",
                      paddingLeft: 0,
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 5,
                    }}
                  >
                    {msg.bullets.map((b) => (
                      <li
                        key={b}
                        style={{ display: "flex", gap: 6, fontSize: 12 }}
                      >
                        <span style={{ color: "#3abc88", flexShrink: 0 }}>
                          •
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {msg.hasSparkline && (
                  <div style={{ marginTop: 10, height: 60 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sparkData}>
                        <Line
                          type="monotone"
                          dataKey="v"
                          stroke="#3abc88"
                          strokeWidth={2}
                          dot={false}
                          animationDuration={600}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
                {msg.role === "ai" && (
                  <button
                    type="button"
                    style={{
                      marginTop: 10,
                      background: "transparent",
                      border: "1px solid #a8e8cc",
                      color: "#3abc88",
                      borderRadius: 6,
                      padding: "4px 12px",
                      cursor: "pointer",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    Apply this recommendation
                  </button>
                )}
              </div>
            </div>
          ))}
          {isTyping && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "#d6f5e7",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Bot size={16} style={{ color: "#3abc88" }} />
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #a8e8cc",
                  borderRadius: "4px 16px 16px 16px",
                  padding: "14px 18px",
                  display: "flex",
                  gap: 5,
                  alignItems: "center",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`typing-dot typing-dot-${i}`}
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: "#3abc88",
                    }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <div
          style={{
            borderTop: "1px solid #a8e8cc",
            padding: 16,
            display: "flex",
            gap: 10,
            alignItems: "flex-end",
            background: "#fff",
          }}
        >
          <textarea
            data-ocid="ai.chat_input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(inputText);
              }
            }}
            placeholder="Ask about sentiment, competitors, pricing, or crisis management..."
            style={{
              flex: 1,
              border: "1px solid #a8e8cc",
              borderRadius: 8,
              background: "#f0faf5",
              resize: "none",
              height: 44,
              padding: "10px 14px",
              fontSize: 13,
              color: "#042318",
              outline: "none",
              fontFamily: "inherit",
            }}
          />
          <button
            type="button"
            data-ocid="ai.send_button"
            onClick={() => sendMessage(inputText)}
            disabled={isTyping || !inputText.trim()}
            style={{
              width: 44,
              height: 44,
              background: inputText.trim() && !isTyping ? "#3abc88" : "#a8e8cc",
              border: "none",
              borderRadius: 8,
              cursor: inputText.trim() && !isTyping ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "background 0.15s",
            }}
          >
            <Send size={18} style={{ color: "#fff" }} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function SettingsPage() {
  return <div style={{ padding: 24, color: "#042318" }}>Page coming soon</div>;
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
type PageKey =
  | "dashboard"
  | "livefeed"
  | "competitors"
  | "pricing"
  | "alerts"
  | "reports"
  | "aiinsights"
  | "settings";

const NAV_ITEMS: {
  key: PageKey;
  label: string;
  icon: React.ReactNode;
  badge?: boolean;
}[] = [
  { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { key: "livefeed", label: "Live Feed", icon: <Rss size={18} /> },
  { key: "competitors", label: "Competitors", icon: <Users size={18} /> },
  { key: "pricing", label: "Pricing", icon: <Tag size={18} /> },
  { key: "alerts", label: "Alerts", icon: <Bell size={18} />, badge: true },
  { key: "reports", label: "Reports", icon: <FileText size={18} /> },
  { key: "aiinsights", label: "AI Insights", icon: <Sparkles size={18} /> },
  { key: "settings", label: "Settings", icon: <Settings size={18} /> },
];

const PAGE_TITLES: Record<PageKey, string> = {
  dashboard: "Dashboard",
  livefeed: "Live Feed",
  competitors: "Competitors",
  pricing: "Pricing Intelligence",
  alerts: "Alerts & Notifications",
  reports: "Reports",
  aiinsights: "AI Insights",
  settings: "Settings",
};

export default function App() {
  const [activePage, setActivePage] = useState<PageKey>("dashboard");
  const [prevPage, setPrevPage] = useState<PageKey>("dashboard");
  const [pageKey, setPageKey] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [sentimentScore, setSentimentScore] = useState(78.4);
  const [mentionCount, setMentionCount] = useState(14892);
  const [notifCount, setNotifCount] = useState(3);
  const [alerts, setAlerts] = useState(ALERTS_DATA);
  const [badgeBounce, setBadgeBounce] = useState(false);
  const [timeRange, setTimeRange] = useState("24H");

  const alertUnreadCount = alerts.filter((a) => !a.resolved).length;

  // Live simulation
  useEffect(() => {
    const iv5 = setInterval(() => {
      setMentionCount((prev) => prev + Math.floor(Math.random() * 5 + 1));
      setSentimentScore((prev) =>
        Math.max(60, Math.min(95, prev + (Math.random() - 0.5) * 0.4)),
      );
    }, 5000);

    const iv30 = setInterval(() => {
      const newAlert = {
        id: Date.now(),
        severity: Math.random() > 0.7 ? "Warning" : "Info",
        title: "New Activity Detected",
        description:
          "Automated monitoring detected a new pattern worth reviewing.",
        brand: "BrandX",
        platform: "Twitter",
        type: "Info",
        minutesAgo: 0,
        resolved: false,
      };
      setAlerts((prev) => [newAlert, ...prev]);
      setNotifCount((prev) => prev + 1);
      setBadgeBounce(true);
      setTimeout(() => setBadgeBounce(false), 600);
    }, 30000);

    return () => {
      clearInterval(iv5);
      clearInterval(iv30);
    };
  }, []);

  const navigate = useCallback(
    (page: PageKey) => {
      if (page === activePage) return;
      setIsTransitioning(true);
      setTimeout(() => {
        setPrevPage(activePage);
        setActivePage(page);
        setPageKey((k) => k + 1);
        setIsTransitioning(false);
      }, 120);
    },
    [activePage],
  );

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <DashboardPage sentimentScore={+sentimentScore.toFixed(1)} />;
      case "livefeed":
        return <LiveFeedPage mentionCount={mentionCount} />;
      case "competitors":
        return <CompetitorsPage />;
      case "pricing":
        return <PricingPage />;
      case "alerts":
        return <AlertsPage alerts={alerts} />;
      case "reports":
        return <ReportsPage />;
      case "aiinsights":
        return <AIInsightsPage />;
      case "settings":
        return <SettingsPage />;
    }
  };

  void prevPage;

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        fontFamily: "General Sans, sans-serif",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: 220,
          flexShrink: 0,
          background: "#0d5a3c",
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 100,
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: "20px 20px 16px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "#3abc88",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Zap size={18} style={{ color: "#fff" }} />
            </div>
            <span
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: "#fff",
                letterSpacing: "-0.02em",
              }}
            >
              SentientEdge
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                type="button"
                data-ocid={`nav.${item.key}`}
                onClick={() => navigate(item.key)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 12px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  marginBottom: 2,
                  textAlign: "left",
                  transition: "all 0.15s ease",
                  background: isActive ? "#3abc88" : "transparent",
                  color: isActive ? "#fff" : "#9FE1CB",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "rgba(255,255,255,0.08)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "transparent";
                }}
              >
                {item.icon}
                <span style={{ fontSize: 13, fontWeight: 600 }}>
                  {item.label}
                </span>
                {item.badge && alertUnreadCount > 0 && (
                  <span
                    className={badgeBounce ? "badge-bounce" : ""}
                    style={{
                      marginLeft: "auto",
                      background: "#e24b4a",
                      color: "#fff",
                      borderRadius: 99,
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "1px 6px",
                      minWidth: 18,
                      textAlign: "center",
                    }}
                  >
                    {alertUnreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div
          style={{
            padding: "14px 16px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#3abc88",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 12,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            AJ
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>
              Alex Johnson
            </div>
            <div style={{ fontSize: 10, color: "#9FE1CB" }}>Brand Manager</div>
          </div>
        </div>
      </div>

      {/* Main area */}
      <div
        style={{
          flex: 1,
          marginLeft: 220,
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Topbar */}
        <div
          style={{
            background: "#fff",
            borderBottom: "1px solid #a8e8cc",
            padding: "0 24px",
            height: 56,
            display: "flex",
            alignItems: "center",
            gap: 16,
            flexShrink: 0,
            position: "sticky",
            top: 0,
            zIndex: 50,
          }}
        >
          {/* Page title */}
          <div
            style={{
              fontWeight: 800,
              fontSize: 16,
              color: "#042318",
              marginRight: 8,
            }}
          >
            {PAGE_TITLES[activePage]}
          </div>

          {/* Brand selector */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "#f0faf5",
              border: "1px solid #a8e8cc",
              borderRadius: 8,
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "#3abc88",
              }}
            />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#042318" }}>
              BrandX
            </span>
            <ChevronDown size={12} style={{ color: "#3abc88" }} />
          </div>

          {/* Time range */}
          <div
            style={{
              display: "flex",
              gap: 2,
              background: "#f0faf5",
              borderRadius: 8,
              padding: 3,
              border: "1px solid #a8e8cc",
            }}
          >
            {["1H", "24H", "7D", "30D", "90D"].map((t) => (
              <button
                type="button"
                key={t}
                data-ocid={`topbar.timerange.${t}`}
                onClick={() => setTimeRange(t)}
                style={{
                  padding: "3px 10px",
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  fontSize: 11,
                  fontWeight: 600,
                  transition: "all 0.15s ease",
                  background: timeRange === t ? "#3abc88" : "transparent",
                  color: timeRange === t ? "#fff" : "#3abc88",
                }}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Live dot */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginLeft: 4,
            }}
          >
            <span
              className="live-dot"
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#3abc88",
                display: "inline-block",
              }}
            />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#3abc88" }}>
              Live
            </span>
          </div>

          <div style={{ flex: 1 }} />

          {/* Search */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "#f0faf5",
              border: "1px solid #a8e8cc",
              borderRadius: 8,
              padding: "5px 10px",
            }}
          >
            <Search size={13} style={{ color: "#3abc88" }} />
            <input
              placeholder="Search..."
              style={{
                border: "none",
                background: "transparent",
                outline: "none",
                fontSize: 12,
                color: "#042318",
                width: 130,
              }}
            />
          </div>

          {/* Bell */}
          <div style={{ position: "relative", cursor: "pointer" }}>
            <Bell size={20} style={{ color: "#1f9e6e" }} />
            {notifCount > 0 && (
              <span
                className={badgeBounce ? "badge-bounce" : ""}
                style={{
                  position: "absolute",
                  top: -4,
                  right: -4,
                  background: "#e24b4a",
                  color: "#fff",
                  borderRadius: 99,
                  fontSize: 9,
                  fontWeight: 700,
                  padding: "1px 4px",
                  minWidth: 14,
                  textAlign: "center",
                }}
              >
                {notifCount}
              </span>
            )}
          </div>

          {/* Settings icon */}
          <Settings
            size={18}
            style={{ color: "#1f9e6e", cursor: "pointer" }}
            onClick={() => navigate("settings")}
          />
        </div>

        {/* Content */}
        <div
          key={pageKey}
          className={isTransitioning ? "" : "page-enter"}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: 24,
            background: "#f0faf5",
          }}
        >
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
