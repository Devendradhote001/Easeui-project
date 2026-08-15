import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";

import { cn } from "@/libs/utils";
import { TOOLTIP_STYLES } from "./tooltipStyles";


const TooltipProvider = TooltipPrimitive.Provider;

const Tooltip = TooltipPrimitive.Root;

const TooltipTrigger = TooltipPrimitive.Trigger;




if (typeof document !== "undefined" && !document.getElementById("ease-tooltip-styles")) {
  const el = document.createElement("style");
  el.id = "ease-tooltip-styles";
  el.textContent = TOOLTIP_STYLES;
  document.head.appendChild(el);
}



const tooltipVariants = cva(
  "z-50 overflow-hidden rounded-md text-sm font-medium shadow-md will-change-transform",
  {
    variants: {
      variant: {
        dark:        "bg-slate-900 text-white",
        light:       "bg-white text-slate-900 border border-gray-200",
        primary:     "bg-indigo-600 text-white",
        destructive: "bg-red-700 text-white",
      },
      size: {
        sm:      "px-2 py-1 text-xs",
        default: "px-3 py-1.5 text-sm",
        lg:      "px-4 py-2 text-base",
      },
    },
    defaultVariants: {
      variant: "dark",
      size:    "default",
    },
  }
);

export type TooltipAnimation = "slide" | "fade" | "scale" | "bounce";

interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
    VariantProps<typeof tooltipVariants> {
  animation?: TooltipAnimation;
}

const animationClass: Record<TooltipAnimation, string> = {
  slide:  "tooltip-slide",
  fade:   "tooltip-fade",
  scale:  "tooltip-scale",
  bounce: "tooltip-bounce",
};

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(
  (
    {
      className,
      variant,
      size,
      animation = "slide",
      sideOffset = 6,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          ref={ref}
          sideOffset={sideOffset}
          className={cn(
            tooltipVariants({ variant, size }),
            animationClass[animation],
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow
            className={cn(
              variant === "light"       ? "fill-white stroke-gray-200" :
              variant === "primary"     ? "fill-indigo-600" :
              variant === "destructive" ? "fill-red-700" :
              "fill-slate-900"
            )}
          />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    );
  }
);

TooltipContent.displayName = TooltipPrimitive.Content.displayName;


export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  tooltipVariants,
};