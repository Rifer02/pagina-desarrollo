import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono",
        "bg-surface-600 text-zinc-400 border border-white/10",
        className
      )}
    >
      {children}
    </span>
  );
}
