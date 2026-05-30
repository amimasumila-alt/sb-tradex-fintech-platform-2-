export const tickerData = [
  { symbol: "NIFTY 50", price: "24,850.75", change: 1.24 },
  { symbol: "SENSEX", price: "81,234.56", change: 0.82 },
  { symbol: "BANKNIFTY", price: "52,345.20", change: -0.34 },
  { symbol: "RELIANCE", price: "2,945.30", change: 1.92 },
  { symbol: "TCS", price: "4,128.65", change: 0.46 },
  { symbol: "INFY", price: "1,876.40", change: -0.21 },
  { symbol: "HDFC BANK", price: "1,712.90", change: 0.74 },
  { symbol: "TATAMOTORS", price: "978.55", change: 2.31 },
  { symbol: "GOLD", price: "72,450", change: 0.53 },
  { symbol: "CRUDE OIL", price: "6,512", change: -1.12 },
  { symbol: "BTC/USD", price: "67,420", change: 3.18 },
  { symbol: "EUR/USD", price: "1.0842", change: -0.09 },
];

export const features = [
  {
    icon: "Crosshair",
    title: "Expert Signals",
    desc: "Precision calls backed by 8+ years of market experience. Our win rate speaks for itself.",
  },
  {
    icon: "TrendingUp",
    title: "Real-Time Analysis",
    desc: "Live market breakdowns. No guesswork. No hindsight heroes.",
  },
  {
    icon: "Users",
    title: "Premium Community",
    desc: "Join a private network of serious traders. Share, learn, grow.",
  },
  {
    icon: "Award",
    title: "Proven Track Record",
    desc: "Exposed, transparent results. Every call documented.",
  },
];

export const stats = [
  { value: 92, suffix: "%", label: "Signal Accuracy" },
  { value: 50, prefix: "₹", suffix: "Cr+", label: "Volume Guided" },
  { value: 2500, suffix: "+", label: "Active Members" },
  { value: 8, suffix: "+", label: "Years Experience" },
];

export const testimonials = [
  {
    name: "Arjun Mehta",
    since: "Member since 2022",
    quote:
      "SB Tradex completely changed how I approach the markets. The discipline I learned here turned my account from red to consistently green.",
    initials: "AM",
  },
  {
    name: "Priya Sharma",
    since: "Member since 2021",
    quote:
      "The community alone is worth the price. Surrounded by serious traders, learning every single day. Ikbal's calls are razor sharp.",
    initials: "PS",
  },
  {
    name: "Rahul Verma",
    since: "Member since 2023",
    quote:
      "I went from blowing up accounts to managing risk like a professional. The mentorship is genuinely life-changing.",
    initials: "RV",
  },
  {
    name: "Sneha Iyer",
    since: "Member since 2022",
    quote:
      "Transparent results, real education, zero hype. This is the only trading group that actually delivers what it promises.",
    initials: "SI",
  },
  {
    name: "Karan Singh",
    since: "Member since 2021",
    quote:
      "The live trading room is electric. Watching the analysis unfold in real time taught me more than any course ever could.",
    initials: "KS",
  },
  {
    name: "Ananya Das",
    since: "Member since 2023",
    quote:
      "Joined as a complete beginner. Six months later I'm trading with confidence and a real strategy. Forever grateful.",
    initials: "AD",
  },
];

export interface Plan {
  name: string;
  price: number;
  highlight?: boolean;
  badge?: string;
  cta: string;
  features: string[];
}

export const plans: Plan[] = [
  {
    name: "Basic",
    price: 999,
    cta: "Get Started",
    features: [
      "Daily market updates",
      "2-3 trading signals / week",
      "Community access",
      "Basic chart analysis",
    ],
  },
  {
    name: "Pro",
    price: 2499,
    highlight: true,
    badge: "MOST POPULAR",
    cta: "Go Pro",
    features: [
      "Everything in Basic",
      "5-7 premium signals / week",
      "Live trading sessions",
      "Portfolio review",
      "Priority support",
    ],
  },
  {
    name: "Elite",
    price: 4999,
    cta: "Apply for Elite",
    features: [
      "Everything in Pro",
      "1-on-1 mentorship with Ikbal",
      "Custom trading strategy",
      "Exclusive research reports",
      "Private Telegram group",
      "Direct phone support",
    ],
  },
];

export const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Pricing", path: "/pricing" },
  { name: "Insights", path: "/insights" },
  { name: "Contact", path: "/contact" },
];

export const founderQuotes = [
  "Discipline over impulse.",
  "Strategy over luck.",
  "Community over isolation.",
  "The market rewards the prepared.",
];

export const marketCards = [
  { name: "NIFTY 50", price: "24,850.75", change: 1.2 },
  { name: "SENSEX", price: "81,234.56", change: 0.8 },
  { name: "BANKNIFTY", price: "52,345.20", change: -0.3 },
  { name: "GOLD", price: "₹72,450", change: 0.5 },
];

export const signals = [
  {
    stock: "RELIANCE",
    dir: "BUY",
    entry: "2,910",
    target: "2,985",
    sl: "2,875",
    status: "ACTIVE",
    time: "09:42 AM",
  },
  {
    stock: "TATAMOTORS",
    dir: "BUY",
    entry: "955",
    target: "990",
    sl: "938",
    status: "TARGET HIT",
    time: "Yesterday",
  },
  {
    stock: "HDFC BANK",
    dir: "SELL",
    entry: "1,728",
    target: "1,680",
    sl: "1,752",
    status: "ACTIVE",
    time: "10:15 AM",
  },
  {
    stock: "INFY",
    dir: "BUY",
    entry: "1,860",
    target: "1,910",
    sl: "1,835",
    status: "SL HIT",
    time: "2 days ago",
  },
];

export const insights = [
  {
    title: "Why Risk Management Beats Stock Picking Every Time",
    category: "Trading Tips",
    date: "Mar 12, 2024",
    read: "6 min read",
    excerpt:
      "The traders who survive aren't the ones who pick the most winners — they're the ones who lose the least on their losers.",
  },
  {
    title: "NIFTY Outlook: Key Levels to Watch This Week",
    category: "Market Analysis",
    date: "Mar 10, 2024",
    read: "4 min read",
    excerpt:
      "After a strong rally, the index approaches a critical resistance zone. Here's our roadmap for the week ahead.",
  },
  {
    title: "The Psychology of the Perfect Entry",
    category: "Education",
    date: "Mar 7, 2024",
    read: "8 min read",
    excerpt:
      "Your edge isn't the setup — it's your ability to wait for it without flinching. A deep dive into trader patience.",
  },
  {
    title: "3 Midcap Stocks Showing Institutional Accumulation",
    category: "Stock Picks",
    date: "Mar 5, 2024",
    read: "5 min read",
    excerpt:
      "Smart money leaves footprints. We break down three names where the volume tells a quiet but compelling story.",
  },
  {
    title: "Forex 101: Reading the Dollar Index Like a Pro",
    category: "Education",
    date: "Mar 2, 2024",
    read: "7 min read",
    excerpt:
      "The DXY moves everything. Understand it and you'll understand half the macro picture before it even hits the news.",
  },
  {
    title: "Commodities Heat Up: Gold's Next Major Move",
    category: "News",
    date: "Feb 28, 2024",
    read: "5 min read",
    excerpt:
      "With central banks accumulating at record pace, the yellow metal may be setting up for its most explosive year yet.",
  },
];

export const milestones = [
  { year: "2021", title: "The Beginning", desc: "Ikbal Malik launches SB Tradex with a small circle of dedicated traders." },
  { year: "2022", title: "1,000 Members", desc: "The community crosses its first major milestone with proven, documented results." },
  { year: "2023", title: "Elite Mentorship", desc: "Launch of 1-on-1 mentorship and the private Elite trading room." },
  { year: "2024", title: "₹50Cr+ Guided", desc: "SB Tradex becomes one of India's most trusted premium trading communities." },
];
