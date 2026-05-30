import { cn } from "../../utils/cn";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-bg-secondary/70 p-6 backdrop-blur-md transition-all duration-300",
        hover &&
          "hover:-translate-y-1 hover:border-[var(--border-gold)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      {hover && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
