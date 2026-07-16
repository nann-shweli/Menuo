import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning" | "danger" | "muted";
  size?: "sm" | "md";
  className?: string;
}

const variantClasses = {
  primary: "bg-primary text-white",
  secondary: "bg-primary-50 text-primary-dark",
  success: "bg-emerald-500/10 text-emerald-600",
  warning: "bg-amber-500/10 text-amber-600",
  danger: "bg-red-500/10 text-red-600",
  muted: "bg-border-light text-muted",
};

const sizeClasses = {
  sm: "text-[10px] px-1.5 py-0.5 min-w-[18px]",
  md: "text-xs px-2 py-0.5 min-w-[22px]",
};

export default function Badge({
  children,
  variant = "primary",
  size = "sm",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-semibold rounded-full leading-none",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}
