import { tickerData } from "../../lib/constants";
import { cn } from "../../utils/cn";

export default function Ticker() {
  const items = [...tickerData, ...tickerData];
  return (
    <div className="marquee-pause relative overflow-hidden border-y border-[var(--border-subtle)] bg-bg-secondary/50 py-3">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="flex w-max animate-marquee gap-8">
        {items.map((item, i) => {
          const up = item.change >= 0;
          return (
            <div key={i} className="flex items-center gap-2 whitespace-nowrap px-2">
              <span className="text-sm font-medium text-text-secondary">{item.symbol}</span>
              <span className="text-sm font-semibold text-text-primary">{item.price}</span>
              <span className={cn("text-xs font-semibold", up ? "text-profit" : "text-loss")}>
                {up ? "▲" : "▼"} {Math.abs(item.change).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
