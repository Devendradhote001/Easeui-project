import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const inputVariants = cva(
  "w-full rounded-xl border focus:outline-none shadow-xs transition-all duration-200 bg-white text-stone-900 placeholder:text-stone-400 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500",
  {
    variants: {
      size: {
        sm: "px-3 py-1.5 text-xs sm:text-sm",
        md: "px-3.5 py-2.5 text-sm",
        lg: "px-4 py-3 text-base",
      },
      tone: {
        default:
          "border-stone-300 dark:border-stone-700 focus:border-orange-500 focus:ring-3 focus:ring-orange-500/20 dark:focus:border-orange-500 dark:focus:ring-orange-500/20",
        error:
          "border-red-400 focus:ring-3 focus:ring-red-400/20 focus:border-red-500 dark:border-red-500",
        success:
          "border-emerald-400 focus:ring-3 focus:ring-emerald-400/20 focus:border-emerald-500 dark:border-emerald-500",
      },
      disabled: {
        true: "bg-stone-100 text-stone-400 dark:bg-stone-800/60 dark:text-stone-500 cursor-not-allowed opacity-75",
      },
    },
    defaultVariants: {
      size: "md",
      tone: "default",
      disabled: false,
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "disabled">,
    VariantProps<typeof inputVariants> {
  label?: string;
  hint?: string;
  error?: string;
  id?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      className,
      size = "md",
      tone,
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const inputId =
      id ||
      React.useId?.() ||
      `input-${Math.random().toString(36).slice(2, 9)}`;
    return (
      <div className="flex flex-col gap-1.5 w-full text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-300"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(inputVariants({ size, tone, disabled }), className)}
          disabled={disabled}
          {...props}
        />
        {error ? (
          <p className="text-xs text-red-500">{error}</p>
        ) : hint ? (
          <p className="text-xs text-stone-500 dark:text-stone-400">{hint}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
export { Input, inputVariants };
