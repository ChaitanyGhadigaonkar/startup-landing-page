import cn from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent";
}

const Badge = ({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        variant === "default" &&
          "border-border bg-muted text-muted-foreground",
        variant === "accent" &&
          "border-accent/30 bg-accent/10 text-accent",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
