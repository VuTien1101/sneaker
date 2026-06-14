import clsx from "clsx";
import { ReactNode } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={clsx(
        "bg-black/50 border-b-2 border-white/20 h-12 px-4 py-2 text-white text-sm",
        "placeholder:text-white/30",
        "focus-visible:outline-none focus-visible:border-bitcoin-orange focus-visible:shadow-[0_10px_20px_-10px_rgba(247,147,26,0.3)]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "transition-fast",
        className,
      )}
      {...props}
    />
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={clsx(
        "bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white text-sm",
        "placeholder:text-white/30",
        "focus-visible:outline-none focus-visible:border-bitcoin-orange focus-visible:ring-2 focus-visible:ring-bitcoin-orange/20",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "transition-fast resize-none",
        className,
      )}
      {...props}
    />
  );
}
