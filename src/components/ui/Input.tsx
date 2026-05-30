import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={id} className="mb-2 block text-xs font-medium tracking-wide text-text-secondary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "w-full rounded-xl border bg-bg-primary/60 px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary transition-all duration-200 outline-none",
            "focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,168,76,0.15)]",
            error ? "border-loss" : "border-[var(--border-visible)]",
            className
          )}
          {...props}
        />
        {error && <p className="mt-1.5 text-xs text-loss">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
