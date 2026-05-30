import { cn } from "../../utils/cn";

interface LogoProps {
  className?: string;
  showParent?: boolean;
}

export default function Logo({ className, showParent = true }: LogoProps) {
  return (
    <div className={cn("flex flex-col leading-none", className)}>
      <div className="flex items-center" style={{ letterSpacing: "0.15em" }}>
        <span className="font-display text-xl font-bold text-text-primary">SB</span>
        <span className="mx-2 h-1.5 w-1.5 rounded-full bg-gold" />
        <span className="font-display text-xl font-light text-text-primary">TRADEX</span>
      </div>
      {showParent && (
        <span
          className="mt-1 text-[8px] font-light text-text-tertiary"
          style={{ letterSpacing: "0.25em" }}
        >
          by IKTAJ GROUP
        </span>
      )}
    </div>
  );
}
