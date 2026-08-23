import React, { useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";
import gsap from "gsap";

const tooltipVariants = cva(
  "absolute z-50 px-3 py-1.5 text-sm rounded-md shadow-md pointer-events-none whitespace-nowrap",
  {
    variants: {
      variant: {
        dark: "bg-gray-900 text-white",
        light: "bg-white text-gray-800 border border-gray-200",
        primary: "bg-indigo-600 text-white",
        destructive: "bg-red-600 text-white",
        success: "bg-green-600 text-white",
      },
      placement: {
        top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
        bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
        left: "right-full top-1/2 -translate-y-1/2 mr-2",
        right: "left-full top-1/2 -translate-y-1/2 ml-2",
      },
    },
    defaultVariants: {
      variant: "dark",
      placement: "top",
    },
  }
);

const arrowVariants = cva("absolute w-2 h-2 rotate-45", {
  variants: {
    variant: {
      dark: "bg-gray-900",
      light: "bg-white border-gray-200",
      primary: "bg-indigo-600",
      destructive: "bg-red-600",
      success: "bg-green-600",
    },
    placement: {
      top: "top-full left-1/2 -translate-x-1/2 -mt-1",
      bottom: "bottom-full left-1/2 -translate-x-1/2 mb-[-4px]",
      left: "left-full top-1/2 -translate-y-1/2 -ml-1",
      right: "right-full top-1/2 -translate-y-1/2 mr-[-4px]",
    },
  },
  defaultVariants: {
    variant: "dark",
    placement: "top",
  },
});

interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "content">,
    VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  animation?: keyof typeof entranceAnimations;
  showArrow?: boolean;
  delayMs?: number;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      children,
      content,
      variant = "dark",
      placement = "top",
      animation = "fadeIn",
      showArrow = true,
      delayMs = 0,
      className,
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = useState(false);
    const tooltipRef = useRef<HTMLDivElement | null>(null);
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const delayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      if (visible && tooltipRef.current && animation !== "none") {
        entranceAnimations[animation]?.(tooltipRef.current);
      }
    }, [visible, animation]);

    const handleMouseEnter = () => {
      delayTimer.current = setTimeout(() => setVisible(true), delayMs);
    };

    const handleMouseLeave = () => {
      if (delayTimer.current) clearTimeout(delayTimer.current);
      if (tooltipRef.current) {
        gsap.to(tooltipRef.current, {
          opacity: 0,
          duration: 0.15,
          onComplete: () => setVisible(false),
        });
      } else {
        setVisible(false);
      }
    };

    return (
      <div
        ref={(node) => {
          wrapperRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLDivElement | null>).current =
              node;
        }}
        className={cn("relative inline-flex items-center justify-center", className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}

        {visible && (
          <div
            ref={tooltipRef}
            role="tooltip"
            className={cn(tooltipVariants({ variant, placement }))}
          >
            {content}
            {showArrow && (
              <span
                className={cn(arrowVariants({ variant, placement }))}
                aria-hidden="true"
              />
            )}
          </div>
        )}
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip, tooltipVariants };
