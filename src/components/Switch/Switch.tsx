import React, { useState, useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import gsap from "gsap";

const switchTrackVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-orange-500 data-[state=checked]:to-amber-500 data-[state=unchecked]:bg-stone-300 dark:data-[state=unchecked]:bg-stone-700",
        dark: "data-[state=checked]:bg-stone-950 data-[state=unchecked]:bg-stone-300 dark:data-[state=checked]:bg-stone-100 dark:data-[state=unchecked]:bg-stone-700",
        light: "data-[state=checked]:bg-stone-100 border border-stone-300 data-[state=unchecked]:bg-stone-200 dark:data-[state=checked]:bg-stone-800 dark:data-[state=unchecked]:bg-stone-700",
        success:
          "data-[state=checked]:bg-emerald-500 data-[state=unchecked]:bg-stone-300 dark:data-[state=unchecked]:bg-stone-700",
      },
      size: {
        sm: "h-5 w-9 p-0.5",
        md: "h-6 w-11 p-0.5",
        lg: "h-7 w-14 p-1",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

const thumbSizes = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-5 w-5",
};

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange">,
    VariantProps<typeof switchTrackVariants> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked,
      defaultChecked = false,
      onCheckedChange,
      disabled = false,
      variant = "primary",
      size = "md",
      label,
      description,
      className,
      ...props
    },
    ref
  ) => {
    const [isChecked, setIsChecked] = useState(checked !== undefined ? checked : defaultChecked);
    const thumbRef = useRef<HTMLSpanElement | null>(null);

    useEffect(() => {
      if (checked !== undefined) {
        setIsChecked(checked);
      }
    }, [checked]);

    const activeSize = size || "md";

    useEffect(() => {
      const thumb = thumbRef.current;
      if (!thumb) return;

      const translateX =
        activeSize === "sm" ? 16 : activeSize === "lg" ? 28 : 20;

      if (isChecked) {
        gsap.to(thumb, {
          x: translateX,
          duration: 0.2,
          ease: "power2.out",
        });
      } else {
        gsap.to(thumb, {
          x: 0,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    }, [isChecked, activeSize]);

    const toggle = () => {
      if (disabled) return;
      const next = !isChecked;
      if (checked === undefined) {
        setIsChecked(next);
      }
      onCheckedChange?.(next);
    };

    const thumbColor =
      variant === "dark"
        ? "bg-white dark:bg-stone-900"
        : variant === "light"
        ? "bg-stone-800 dark:bg-stone-100"
        : "bg-white";

    const switchButton = (
      <button
        type="button"
        role="switch"
        ref={ref}
        aria-checked={isChecked}
        data-state={isChecked ? "checked" : "unchecked"}
        disabled={disabled}
        onClick={toggle}
        className={cn(switchTrackVariants({ variant, size }), className)}
        {...props}
      >
        <span
          ref={thumbRef}
          data-state={isChecked ? "checked" : "unchecked"}
          className={cn(
            "pointer-events-none block rounded-full shadow-xs ring-0",
            thumbSizes[activeSize],
            thumbColor
          )}
        />
      </button>
    );

    if (label || description) {
      return (
        <div className="flex items-center justify-between gap-4 text-left">
          <div className="flex flex-col">
            {label && (
              <label
                onClick={toggle}
                className={cn(
                  "text-sm font-semibold text-stone-900 dark:text-stone-100 cursor-pointer select-none",
                  disabled && "opacity-50 cursor-not-allowed"
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <span className="text-xs text-stone-500 dark:text-stone-400 select-none">
                {description}
              </span>
            )}
          </div>
          {switchButton}
        </div>
      );
    }

    return switchButton;
  }
);

Switch.displayName = "Switch";
