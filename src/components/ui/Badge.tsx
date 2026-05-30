import { cn } from "../../utils/cn";
import type { ReactNode } from "react";

type Tone = "gold" | "green" | "red" | "neutral" | "blue";

const tones: Record<Tone, string> = {
  gold: "bg-[rgba(201,168,76,0.12)] text-gold border-[rgba(201,168,76,0.3)]",
  green: "bg-[rgba(34,197,94,0.12)] text-profit border-[rgba(34,197,94,0.3)]",
  red: "bg-[rgba(239,68,68,0.12)] text-loss border-[rgba(239,68,68,0.3)]",
  blue: "bg-[rgba(59,130,246,0.12)] text-info border-[rgba(59,130,246,0.3)]",
  neutral: "bg-bg-tertiary text-text-secondary border-[var(--border-visible)]",
};

export default function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-widest uppercase",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
