import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = Array.from({ length: 30 }).map((_, i) => {
  const base = i * 1500 + Math.sin(i / 2) * 4000 + (i > 18 ? 8000 : 0);
  return { day: i + 1, pnl: Math.round(base) };
});

export default function PLChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 10, right: 6, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="pnlFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="day" tick={{ fill: "#52525B", fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "#52525B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
        <Tooltip
          contentStyle={{
            background: "#111113",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            fontSize: 12,
          }}
          labelStyle={{ color: "#A1A1AA" }}
          formatter={(v) => [`₹${Number(v).toLocaleString("en-IN")}`, "P&L"]}
          labelFormatter={(l) => `Day ${l}`}
        />
        <Area type="monotone" dataKey="pnl" stroke="#22C55E" strokeWidth={2} fill="url(#pnlFill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
