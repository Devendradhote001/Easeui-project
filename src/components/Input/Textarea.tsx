import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/libs/utils";

const textareaCls = cva(
  "w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 px-3.5 py-2.5 resize-y focus:border-orange-500 dark:focus:border-orange-500 focus:outline-none focus:ring-3 focus:ring-orange-500/20 shadow-xs transition-all",
  {
    variants: {
      size: {
        sm: "text-xs sm:text-sm",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: { size: "md" },
  }
);

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  size?: "sm" | "md" | "lg";
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, size, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full text-left">
        {label && (
          <label className="text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-300">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(textareaCls({ size }), className)}
          {...props}
        />
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
