import React, { useState } from "react";
import { cn } from "@/libs/utils";
import { cva } from "class-variance-authority";

const wrapper = cva("relative w-full text-left");
const inputCls = cva(
  "w-full bg-transparent border-b border-stone-300 dark:border-stone-700 pb-2 pt-6 focus:border-orange-500 dark:focus:border-orange-500 focus:outline-none transition-all text-stone-900 dark:text-stone-100",
  {
    variants: {
      size: {
        sm: "text-xs sm:text-sm",
        md: "text-sm sm:text-base",
        lg: "text-base sm:text-lg",
      },
    },
    defaultVariants: { size: "md" },
  }
);

export interface FloatingLabelProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  size?: "sm" | "md" | "lg";
}

export const FloatingLabelInput = React.forwardRef<
  HTMLInputElement,
  FloatingLabelProps
>(({ label, size = "md", className, ...props }, ref) => {
  const [focused, setFocused] = useState(false);
  const filled = !!(props.value ?? props.defaultValue);
  const shrink = focused || filled;
  return (
    <div className={wrapper()}>
      <input
        ref={ref}
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        className={cn(inputCls({ size }), className)}
      />
      <label
        className={cn(
          "absolute left-0 top-2 origin-left pointer-events-none transform transition-all text-stone-500 dark:text-stone-400 font-medium",
          shrink
            ? "-translate-y-3.5 scale-75 text-orange-600 dark:text-orange-400 font-semibold"
            : "translate-y-2 scale-100"
        )}
      >
        {label}
      </label>
    </div>
  );
});
FloatingLabelInput.displayName = "FloatingLabelInput";
