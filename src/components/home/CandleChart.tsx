import { useMemo } from "react";

interface Candle {
  o: number;
  c: number;
  h: number;
  l: number;
}

function genCandles(n: number): Candle[] {
  let price = 100;
  const arr: Candle[] = [];
  let seed = 42;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = 0; i < n; i++) {
    const o = price;
    const drift = (rand() - 0.42) * 6;
    const c = Math.max(40, o + drift);
    const h = Math.max(o, c) + rand() * 3;
    const l = Math.min(o, c) - rand() * 3;
    arr.push({ o, c, h, l });
    price = c;
  }
  return arr;
}

export default function CandleChart({ height = 320 }: { height?: number }) {
  const candles = useMemo(() => genCandles(48), []);
  const width = 800;
  const padding = 10;
  const allHigh = Math.max(...candles.map((c) => c.h));
  const allLow = Math.min(...candles.map((c) => c.l));
  const range = allHigh - allLow || 1;
  const chartH = height - 50;
  const cw = (width - padding * 2) / candles.length;

  const y = (v: number) => padding + chartH - ((v - allLow) / range) * chartH;

  return (
    <div className="w-full overflow-hidden">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(201,168,76,0.3)" />
            <stop offset="100%" stopColor="rgba(201,168,76,0)" />
          </linearGradient>
        </defs>
        {/* grid lines */}
        {[0.25, 0.5, 0.75].map((g) => (
          <line
            key={g}
            x1={padding}
            x2={width - padding}
            y1={padding + chartH * g}
            y2={padding + chartH * g}
            stroke="rgba(255,255,255,0.04)"
            strokeWidth={1}
          />
        ))}
        {/* volume bars */}
        {candles.map((c, i) => {
          const x = padding + i * cw;
          const vh = 12 + ((c.h - c.l) / range) * 30;
          return (
            <rect
              key={`v${i}`}
              x={x + cw * 0.2}
              y={height - 12 - vh}
              width={cw * 0.6}
              height={vh}
              fill="url(#volGrad)"
            />
          );
        })}
        {/* candles */}
        {candles.map((c, i) => {
          const x = padding + i * cw + cw / 2;
          const up = c.c >= c.o;
          const color = up ? "#22C55E" : "#EF4444";
          return (
            <g key={i}>
              <line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} stroke={color} strokeWidth={1} />
              <rect
                x={x - cw * 0.3}
                y={y(Math.max(c.o, c.c))}
                width={cw * 0.6}
                height={Math.max(1, Math.abs(y(c.o) - y(c.c)))}
                fill={color}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
