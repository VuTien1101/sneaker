import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import { ReactNode } from "react";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full text-xs font-mono font-semibold transition-smooth",
  {
    variants: {
      variant: {
        default:
          "bg-bitcoin-orange/20 text-bitcoin-orange border border-bitcoin-orange/50",
        gold: "bg-bitcoin-gold/20 text-bitcoin-gold border border-bitcoin-gold/50",
        outline: "border border-white/30 text-white",
        ghost: "bg-white/10 text-white",
      },
      size: {
        sm: "px-2 py-1",
        md: "px-3 py-1.5",
        lg: "px-4 py-2",
      },
      pulse: {
        true: "animate-ping",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      pulse: false,
    },
  },
);

interface BadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  children: ReactNode;
}

export function Badge({
  className,
  variant,
  size,
  pulse,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clsx(badgeVariants({ variant, size, pulse }), className)}
      {...props}
    />
  );
}

export { badgeVariants };
