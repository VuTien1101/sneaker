import { cva, type VariantProps } from "class-variance-authority";
import { ReactNode } from "react";
import clsx from "clsx";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-mono font-semibold uppercase tracking-wider transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitcoin-orange disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-bitcoin text-white shadow-glow-orange hover:shadow-glow-orange-lg hover:scale-105",
        outline:
          "border-2 border-white/20 text-white hover:border-white hover:bg-white/10 transition-smooth",
        ghost:
          "text-white hover:bg-white/10 hover:text-bitcoin-orange transition-smooth",
        link: "text-bitcoin-orange hover:underline bg-none border-none shadow-none",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-base min-w-[44px]",
        lg: "h-14 px-8 text-lg min-w-[44px]",
        icon: "h-10 w-10",
      },
      rounded: {
        full: "rounded-full",
        lg: "rounded-lg",
        md: "rounded-md",
        none: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      rounded: "full",
    },
  },
);

interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
}

export function Button({
  className,
  variant,
  size,
  rounded,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(buttonVariants({ variant, size, rounded }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
