import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const kbdVariants = cva(
  "inline-flex items-center justify-center font-mono font-semibold rounded-lg select-none transition-all shadow-xs",
  {
    variants: {
      size: {
        xs: "h-5 min-w-[20px] px-1.5 text-[10px]",
        sm: "h-6 min-w-[24px] px-2 text-xs",
        md: "h-7 min-w-[28px] px-2.5 text-xs",
        lg: "h-8 min-w-[32px] px-3 text-sm",
      },
      variant: {
        default:
          "bg-stone-100 text-stone-800 border border-stone-300 border-b-2 dark:bg-stone-800 dark:text-stone-200 dark:border-stone-700 dark:border-b-stone-600",
        peach:
          "bg-orange-50 text-orange-950 border border-orange-200 border-b-2 dark:bg-orange-950/60 dark:text-orange-200 dark:border-orange-900",
        dark: "bg-stone-900 text-white border border-stone-800 border-b-2 border-b-black dark:bg-stone-100 dark:text-stone-950 dark:border-stone-300",
        outline:
          "bg-transparent text-stone-700 border border-stone-300 dark:text-stone-300 dark:border-stone-700",
      },
    },
    defaultVariants: {
      size: "sm",
      variant: "default",
    },
  }
);

export interface KbdProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof kbdVariants> {
  keys?: string[];
}

export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ children, keys, size, variant, className, ...props }, ref) => {
    if (keys && keys.length > 0) {
      return (
        <span className="inline-flex items-center gap-1">
          {keys.map((keyStr, idx) => (
            <kbd
              key={idx}
              ref={idx === 0 ? ref : undefined}
              className={cn(kbdVariants({ size, variant }), className)}
              {...props}
            >
              {keyStr}
            </kbd>
          ))}
        </span>
      );
    }

    return (
      <kbd
        ref={ref}
        className={cn(kbdVariants({ size, variant }), className)}
        {...props}
      >
        {children}
      </kbd>
    );
  }
);

Kbd.displayName = "Kbd";
