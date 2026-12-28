export type FeatureId = "pace" | "prove" | "momentum" | "role-ready";

export interface StudyFlowFeature {
  id: FeatureId;
  name: string;
  shortLabel: string;
  summary: string;
  anchorHref: string;
  accentBorder: string;
  accentSurface: string;
  accentDot: string;
  accentText: string;
  rows: Array<{
    title: string;
    detail: string;
    actionLabel: string;
  }>;
}

export const STUDYFLOW_NAV = [
  { id: "pace" as const, label: "Pace", href: "#pace" },
  { id: "prove" as const, label: "Prove", href: "#prove" },
  { id: "momentum" as const, label: "Momentum", href: "#momentum" },
  { id: "role-ready" as const, label: "Role Ready", href: "#role-ready" },
  { id: "pricing" as const, label: "Pricing", href: "#pricing" },
];

export const PACE_SYLLABUS_ITEMS = [
  {
    id: "os-sched",
    topic: "Operating Systems · Scheduling",
    date: "Jan 04",
    duration: "45 min",
    defaultDone: true,
  },
  {
    id: "db-norm",
    topic: "DBMS · Indexing & B-Trees",
    date: "Jan 06",
    duration: "50 min",
    defaultDone: true,
  },
  {
    id: "cn-tcp",
    topic: "Networks · TCP Congestion Control",
    date: "Jan 09",
    duration: "40 min",
    defaultDone: false,
  },
  {
    id: "sys-cache",
    topic: "System Design · Distributed Caching",
    date: "Jan 12",
    duration: "60 min",
    defaultDone: false,
  },
];

export const EXIT_CHECK_PROMPT = {
  question:
    "Why does B-Tree indexing outperform a full table scan on range queries?",
  options: [
    "It keeps sorted keys in balanced pages so range bounds jump straight to matching leaves.",
    "It compresses table rows into a single in-memory hash bucket.",
    "It removes the need to store pointers to table records on disk.",
  ],
  correctIndex: 0,
};

export const MOMENTUM_WEEK = [
  { day: "M", status: "verified" as const },
  { day: "T", status: "verified" as const },
  { day: "W", status: "verified" as const },
  { day: "T", status: "shield" as const },
  { day: "F", status: "verified" as const },
  { day: "S", status: "verified" as const },
  { day: "S", status: "verified" as const },
];

export const ROLE_READY_GAPS = [
  {
    id: "sql",
    skill: "Query Optimization & EXPLAIN",
    jdWeight: "High priority",
    status: "gap" as const,
    progress: 42,
    prompt: "Defend why a composite index order matters for WHERE + ORDER BY.",
  },
  {
    id: "api",
    skill: "Idempotent REST API Design",
    jdWeight: "Core match",
    status: "strong" as const,
    progress: 88,
    prompt: "Walk through retry safety with idempotency keys under timeouts.",
  },
  {
    id: "cache",
    skill: "Cache Invalidation Strategies",
    jdWeight: "Gap to close",
    status: "gap" as const,
    progress: 55,
    prompt: "Compare write-through vs. cache-aside for read-heavy endpoints.",
  },
  {
    id: "testing",
    skill: "Integration Testing & Mocking",
    jdWeight: "Core match",
    status: "strong" as const,
    progress: 81,
    prompt: "Explain what you mock at service boundaries vs. run live.",
  },
];

export const FEATURES: StudyFlowFeature[] = [
  {
    id: "pace",
    name: "Pace",
    shortLabel: "Syllabus",
    summary: "Date-bound syllabus planner",
    anchorHref: "#pace",
    accentBorder: "border-[#f6a2a5]",
    accentSurface: "bg-[#fffafa]",
    accentDot: "bg-[#ea6d74]",
    accentText: "text-[#c4454e]",
    rows: [
      {
        title: "Exam-date reverse scheduling",
        detail: "Every chapter mapped to a realistic study window.",
        actionLabel: "Plan",
      },
      {
        title: "Automatic day rebalancing",
        detail: "Missed blocks shift smoothly without piling up.",
        actionLabel: "Balance",
      },
      {
        title: "Clear daily study queue",
        detail: "Only today's topics, never an overwhelming list.",
        actionLabel: "Queue",
      },
    ],
  },
  {
    id: "prove",
    name: "Prove",
    shortLabel: "Focus",
    summary: "Focus timer + 60-second exit check",
    anchorHref: "#prove",
    accentBorder: "border-[#d8dce3]",
    accentSurface: "bg-white",
    accentDot: "bg-[#3b82f6]",
    accentText: "text-[#2563eb]",
    rows: [
      {
        title: "Distraction-free focus timer",
        detail: "Calm countdown anchored to a single syllabus block.",
        actionLabel: "Timer",
      },
      {
        title: "60-second exit check",
        detail: "One crisp recall prompt confirms you retained it.",
        actionLabel: "Verify",
      },
      {
        title: "Verified session log",
        detail: "Only completed, checked sessions count as progress.",
        actionLabel: "Logged",
      },
    ],
  },
  {
    id: "momentum",
    name: "Momentum",
    shortLabel: "Streaks",
    summary: "Verified streaks, shields, and earned discounts",
    anchorHref: "#momentum",
    accentBorder: "border-[#f0d978]",
    accentSurface: "bg-[#fffef7]",
    accentDot: "bg-[#d4a017]",
    accentText: "text-[#9a7109]",
    rows: [
      {
        title: "Verified daily streaks",
        detail: "Earned strictly through completed Prove exit checks.",
        actionLabel: "14 days",
      },
      {
        title: "Flexible streak shields",
        detail: "Rest days stay protected without breaking your rhythm.",
        actionLabel: "2 left",
      },
      {
        title: "Earned fee discounts",
        detail: "Sustained consistency unlocks real plan savings.",
        actionLabel: "15% off",
      },
    ],
  },
  {
    id: "role-ready",
    name: "Role Ready",
    shortLabel: "Career",
    summary: "Resume/JD gap tracker & interview defense",
    anchorHref: "#role-ready",
    accentBorder: "border-[#a2d3ab]",
    accentSurface: "bg-[#fafefa]",
    accentDot: "bg-[#2f9453]",
    accentText: "text-[#21703e]",
    rows: [
      {
        title: "Resume vs. JD gap map",
        detail: "See exact skill gaps between your CV and target role.",
        actionLabel: "Compare",
      },
      {
        title: "Focused gap closure list",
        detail: "Turn missing keywords into prioritized study blocks.",
        actionLabel: "Track",
      },
      {
        title: "Interview defense prompts",
        detail: "Practice explaining every claim clearly under pressure.",
        actionLabel: "Defend",
      },
    ],
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  module: string;
  dotColor: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "I just uploaded my semester syllabus PDF and got a realistic day-by-day plan without writing a single prompt.",
    author: "Rohan Kulkarni",
    role: "Final-year CS student",
    module: "Pace",
    dotColor: "bg-[#ea6d74]",
  },
  {
    id: "t2",
    quote:
      "The 60-second exit check stopped me from passively re-reading notes. If I cannot answer it, the session does not count.",
    author: "Meera Nair",
    role: "Data analyst candidate",
    module: "Prove",
    dotColor: "bg-[#3b82f6]",
  },
  {
    id: "t3",
    quote:
      "Having a streak shield for exam travel days—and actually earning a discount by staying consistent—kept me coming back.",
    author: "Daniel Okafor",
    role: "Pre-med student",
    module: "Momentum",
    dotColor: "bg-[#d4a017]",
  },
  {
    id: "t4",
    quote:
      "Dropping my resume next to the target JD showed the exact two SQL topics I kept glossing over before my interview.",
    author: "Priya Deshmukh",
    role: "Backend engineering prep",
    module: "Role Ready",
    dotColor: "bg-[#2f9453]",
  },
  {
    id: "t5",
    quote:
      "Most planners turn into another prompt-writing chore. StudyFlow stays quiet, reads my files, and shows only today.",
    author: "Ananya Rao",
    role: "Masters applicant",
    module: "Pace",
    dotColor: "bg-[#ea6d74]",
  },
];

export const FREE_PLAN_ITEMS = [
  "Upload 1 syllabus & 1 resume with zero prompts",
  "Date-bound Pace daily schedule",
  "Prove focus timer + 60-second exit checks",
  "Starter Role Ready gap summary",
];

export const PLUS_PLAN_ITEMS = [
  "Unlimited syllabus, resume & JD uploads",
  "Automatic Pace day rebalancing across exams",
  "Verified streaks, extra shields & earned fee discounts",
  "Full Role Ready gap tracker & interview defense prompts",
];

export const FOOTER_COLUMNS = [
  {
    heading: "PRODUCT",
    links: [
      { label: "Pace", href: "#pace" },
      { label: "Prove", href: "#prove" },
      { label: "Momentum", href: "#momentum" },
      { label: "Role Ready", href: "#role-ready" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    heading: "FEATURES",
    links: [
      { label: "Zero-prompt upload", href: "#workspace" },
      { label: "Syllabus planner", href: "#pace" },
      { label: "60s exit check", href: "#prove" },
      { label: "Streaks & shields", href: "#momentum" },
      { label: "Resume/JD defense", href: "#role-ready" },
    ],
  },
  {
    heading: "COMMUNITY",
    links: [
      { label: "Student stories", href: "#reviews" },
      { label: "Reddit Community", href: "#reviews" },
      { label: "X / Twitter", href: "#reviews" },
    ],
  },
  {
    heading: "SUPPORT",
    links: [
      { label: "Help Center", href: "#top" },
      { label: "Contact Support", href: "#top" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "About StudyFlow", href: "#top" },
      { label: "Privacy", href: "#top" },
      { label: "Terms", href: "#top" },
    ],
  },
];
