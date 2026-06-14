import { cva, type VariantProps } from "class-variance-authority";
import { ReactNode } from "react";
import clsx from "clsx";

const cardVariants = cva("bg-matter border border-white/10 transition-smooth", {
  variants: {
    variant: {
      default:
        "rounded-2xl p-8 hover:-translate-y-1 hover:border-bitcoin-orange/50 hover:shadow-[0_0_30px_-10px_rgba(247,147,26,0.2)]",
      glass: "rounded-2xl p-8 glass-morphism",
      flat: "rounded-xl p-6 border-0 bg-matter/50",
      elevated:
        "rounded-2xl p-8 shadow-card-elevation border border-bitcoin-orange/20",
    },
    interactive: {
      true: "cursor-pointer",
      false: "",
    },
  },
  defaultVariants: {
    variant: "default",
    interactive: false,
  },
});

interface CardProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  children: ReactNode;
}

export function Card({ className, variant, interactive, ...props }: CardProps) {
  return (
    <div
      className={clsx(cardVariants({ variant, interactive }), className)}
      {...props}
    />
  );
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={clsx("pb-4", className)} {...props} />;
}

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <h3
      className={clsx(
        "font-heading font-semibold text-2xl text-white",
        className,
      )}
      {...props}
    />
  );
}

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p className={clsx("text-stardust text-sm mt-2", className)} {...props} />
  );
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardContent({ className, ...props }: CardContentProps) {
  return <div className={clsx("pt-0", className)} {...props} />;
}

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div className={clsx("pt-0 flex gap-4", className)} {...props} />;
}

export { cardVariants };
