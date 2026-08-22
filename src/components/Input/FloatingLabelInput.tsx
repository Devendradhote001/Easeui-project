import React, { useState } from "react";
import { cn } from "@/libs/utils";

export interface FloatingLabelProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "h-9 text-sm",
  md: "h-10 text-sm",
  lg: "h-11 text-base",
};

export const FloatingLabelInput = React.forwardRef<HTMLInputElement, FloatingLabelProps>(
  ({ label, size = "md", className, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const filled = !!(props.value ?? props.defaultValue);
    const shrink = focused || filled;

    return (
      <div className="flex flex-col gap-1 w-full">
        <div className="h-5" />
        <div className="relative w-full">
          <input
            ref={ref}
            {...props}
            onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
            onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
            className={cn(
              "w-full rounded-md border px-4 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all",
              sizeMap[size],
              className
            )}
            style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
          />
          <label
            className={cn(
              "absolute left-4 pointer-events-none transition-all duration-150 text-sm",
              shrink ? "-top-5 text-xs" : "top-1/2 -translate-y-1/2"
            )}
            style={{ color: "var(--color-text-subtle)" }}
          >
            {label}
          </label>
        </div>
      </div>
    );
  }
);

FloatingLabelInput.displayName = "FloatingLabelInput";
