import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "../../utils/cn";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: Variant;
  fullWidth?: boolean;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-gold text-bg-primary font-semibold hover:bg-gold-light shadow-[0_0_0_rgba(201,168,76,0)]",
  secondary:
    "bg-transparent text-gold border border-[rgba(201,168,76,0.4)] hover:border-gold hover:bg-[rgba(201,168,76,0.06)]",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary border border-[var(--border-visible)] hover:border-[rgba(255,255,255,0.2)]",
};

export default function Button({
  variant = "primary",
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(201,168,76,0.3)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 text-sm tracking-wide transition-colors duration-200",
        fullWidth && "w-full",
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
