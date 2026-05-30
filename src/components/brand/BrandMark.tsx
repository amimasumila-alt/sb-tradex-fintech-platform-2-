import { cn } from "../../utils/cn";

interface BrandMarkProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export default function BrandMark({ size = 56, showText = false, className }: BrandMarkProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="IKTAJ Group monogram"
      >
        <defs>
          <linearGradient id="igGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8D48B" />
            <stop offset="55%" stopColor="#C9A84C" />
            <stop offset="100%" stopColor="#A07D2E" />
          </linearGradient>
        </defs>
        {/* Hexagonal shield border */}
        <path
          d="M50 4 L88 26 L88 74 L50 96 L12 74 L12 26 Z"
          stroke="url(#igGold)"
          strokeWidth="1.5"
          fill="rgba(201,168,76,0.03)"
        />
        <path
          d="M50 12 L81 30 L81 70 L50 88 L19 70 L19 30 Z"
          stroke="rgba(201,168,76,0.25)"
          strokeWidth="0.75"
          fill="none"
        />
        {/* "I" stroke */}
        <rect x="34" y="30" width="6" height="40" fill="url(#igGold)" />
        {/* "G" interlocking, angular */}
        <path
          d="M68 38 L68 32 L50 32 L44 38 L44 62 L50 68 L68 68 L68 52 L56 52 L56 58 L62 58 L62 62 L50 62 L50 38 Z"
          fill="url(#igGold)"
        />
      </svg>
      {showText && (
        <span
          className="text-text-secondary font-display text-[10px] font-light"
          style={{ letterSpacing: "0.3em" }}
        >
          IKTAJ GROUP
        </span>
      )}
    </div>
  );
}
