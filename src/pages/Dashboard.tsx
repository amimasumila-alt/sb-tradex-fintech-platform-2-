import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Zap,
  Video,
  Briefcase,
  BookOpen,
  Users,
  Settings,
  LogOut,
  ArrowRight,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import Logo from "../components/brand/Logo";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import PLChart from "../components/dashboard/PLChart";
import { marketCards, signals } from "../lib/constants";
import { cn } from "../utils/cn";

const nav: { icon: LucideIcon; label: string; active?: boolean }[] = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Zap, label: "Signals" },
  { icon: Video, label: "Live Room" },
  { icon: Briefcase, label: "Portfolio" },
  { icon: BookOpen, label: "Courses" },
  { icon: Users, label: "Community" },
  { icon: Settings, label: "Settings" },
];

const activity = [
  { text: "RELIANCE signal hit Target 1 (+2.6%)", time: "12 min ago", tone: "green" as const },
  { text: "New live session scheduled for 3:00 PM", time: "1 hr ago", tone: "gold" as const },
  { text: "Ikbal posted a market breakdown in Community", time: "3 hrs ago", tone: "blue" as const },
  { text: "INFY stop-loss triggered (-1.3%)", time: "Yesterday", tone: "red" as const },
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const Sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5">
        <Logo />
      </div>
      <div className="mx-4 mb-2 flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-bg-secondary/60 p-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-gold)] bg-[rgba(201,168,76,0.1)] text-sm font-semibold text-gold">
          AM
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-text-primary">Arjun Mehta</p>
          <p className="text-xs text-gold">Pro Member</p>
        </div>
      </div>
      <nav className="mt-4 flex-1 space-y-1 px-3">
        {nav.map((item) => (
          <button
            key={item.label}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
              item.active
                ? "bg-[rgba(201,168,76,0.1)] text-gold"
                : "text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>
      <button
        onClick={() => navigate("/")}
        className="m-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-loss"
      >
        <LogOut size={18} />
        Logout
      </button>
    </div>
  );

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen border-r border-[var(--border-subtle)] bg-bg-secondary/40 lg:block">
        {Sidebar}
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-64 bg-bg-primary">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-5 text-text-secondary">
              <X size={20} />
            </button>
            {Sidebar}
          </div>
        </div>
      )}

      <main className="px-5 py-6 sm:px-8">
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <Logo />
          <button onClick={() => setOpen(true)} className="text-text-primary">
            <Menu size={24} />
          </button>
        </div>

        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-2xl font-bold text-text-primary sm:text-3xl">
            {greeting()}, <span className="gold-text-gradient">Arjun</span>
          </h1>
          <p className="mt-1 text-sm text-text-tertiary">{today}</p>
        </motion.div>

        {/* Market cards */}
        <div className="hide-scrollbar mt-6 flex gap-4 overflow-x-auto pb-2">
          {marketCards.map((m) => {
            const up = m.change >= 0;
            return (
              <div
                key={m.name}
                className="min-w-[180px] flex-1 rounded-xl border border-[var(--border-subtle)] bg-bg-secondary/60 p-4"
              >
                <p className="text-xs text-text-tertiary">{m.name}</p>
                <p className="mt-1.5 font-display text-lg font-semibold text-text-primary">{m.price}</p>
                <p className={cn("mt-1 text-sm font-medium", up ? "text-profit" : "text-loss")}>
                  {up ? "▲" : "▼"} {Math.abs(m.change)}%
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Signals */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-bg-secondary/40 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-text-primary">Today's Signals</h2>
              <button className="text-xs text-gold hover:text-gold-light">View all</button>
            </div>
            <div className="space-y-3">
              {signals.map((s) => {
                const tone = s.status === "TARGET HIT" ? "green" : s.status === "SL HIT" ? "red" : "gold";
                return (
                  <div
                    key={s.stock + s.time}
                    className="rounded-xl border border-[var(--border-subtle)] bg-bg-primary/40 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-text-primary">{s.stock}</span>
                        <Badge tone={s.dir === "BUY" ? "green" : "red"}>{s.dir}</Badge>
                      </div>
                      <Badge tone={tone}>{s.status}</Badge>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      {[
                        ["Entry", s.entry, "text-text-primary"],
                        ["Target", s.target, "text-profit"],
                        ["Stop Loss", s.sl, "text-loss"],
                      ].map(([label, val, cls]) => (
                        <div key={label} className="rounded-lg bg-bg-tertiary/50 py-2">
                          <p className="text-[10px] uppercase tracking-wide text-text-tertiary">{label}</p>
                          <p className={cn("text-sm font-semibold", cls)}>₹{val}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 text-right text-[10px] text-text-tertiary">{s.time}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-bg-secondary/40 p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-text-primary">P&amp;L Tracker</h2>
                <span className="text-xs text-text-tertiary">Last 30 days</span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-profit">+₹45,230</p>
              <p className="text-xs text-text-tertiary">This month</p>
              <div className="mt-3">
                <PLChart />
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-bg-secondary/40 p-5">
              <h2 className="font-display mb-4 text-lg font-semibold text-text-primary">Recent Activity</h2>
              <div className="space-y-4">
                {activity.map((a, i) => (
                  <div key={i} className="flex gap-3">
                    <span
                      className={cn(
                        "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                        a.tone === "green" && "bg-profit",
                        a.tone === "red" && "bg-loss",
                        a.tone === "gold" && "bg-gold",
                        a.tone === "blue" && "bg-info"
                      )}
                    />
                    <div>
                      <p className="text-sm text-text-secondary">{a.text}</p>
                      <p className="text-xs text-text-tertiary">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="primary">
            Join Live Room <ArrowRight size={16} />
          </Button>
          <Button variant="ghost">View All Signals</Button>
          <Link to="/contact">
            <Button variant="secondary">Contact Mentor</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
