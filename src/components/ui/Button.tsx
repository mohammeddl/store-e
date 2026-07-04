import { type AnchorHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

/** Pill link-button with a sliding hover fill. */
export default function Button({ children, variant = "solid", className, ...props }: ButtonProps) {
  return (
    <a
      {...props}
      className={cn(
        "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-[11px] font-semibold tracking-[0.25em] uppercase transition-colors duration-500",
        variant === "solid" && "bg-ink text-cream hover:text-ink",
        variant === "outline" && "border border-ink/25 text-ink hover:text-cream",
        variant === "light" && "bg-cream text-ink hover:text-cream",
        className
      )}
    >
      <span
        className={cn(
          "absolute inset-0 -z-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0",
          variant === "solid" && "bg-cream",
          variant === "outline" && "bg-ink",
          variant === "light" && "bg-clay"
        )}
      />
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
