import React, { useState, useRef, useEffect } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import gsap from "gsap";

const tooltipVariants = cva(
  "absolute z-50 px-3 py-1.5 text-xs font-semibold rounded-xl shadow-lg pointer-events-none whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        dark: "bg-stone-900 text-stone-100 border border-stone-700 shadow-xl",
        light: "bg-white text-stone-900 border border-stone-200 shadow-md",
        primary: "bg-gradient-to-r from-orange-500 to-amber-500 text-white border border-orange-400 shadow-md shadow-orange-500/20",
        peach: "bg-orange-100 text-orange-950 border border-orange-200 dark:bg-orange-950 dark:text-orange-200 dark:border-orange-800",
        glass: "backdrop-blur-md bg-stone-900/80 text-white border border-white/20 shadow-xl",
      },
    },
    defaultVariants: {
      variant: "dark",
    },
  }
);

export interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "content">,
    VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  delay?: number;
  arrow?: boolean;
  trigger?: "hover" | "click";
  animation?: "scaleIn" | "fadeIn" | "slideUp";
}

export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      content,
      children,
      position = "top",
      variant = "dark",
      delay = 100,
      arrow = true,
      trigger = "hover",
      animation = "scaleIn",
      className,
      ...props
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(false);
    const tooltipRef = useRef<HTMLDivElement | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showTooltip = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setIsVisible(true);
      }, delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (tooltipRef.current) {
        gsap.to(tooltipRef.current, {
          opacity: 0,
          scale: 0.95,
          duration: 0.15,
          ease: "power2.in",
          onComplete: () => setIsVisible(false),
        });
      } else {
        setIsVisible(false);
      }
    };

    const toggleTooltip = () => {
      if (isVisible) {
        hideTooltip();
      } else {
        showTooltip();
      }
    };

    useEffect(() => {
      if (isVisible && tooltipRef.current) {
        const el = tooltipRef.current;
        gsap.killTweensOf(el);

        if (animation === "scaleIn") {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.85 },
            { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)" }
          );
        } else if (animation === "slideUp") {
          gsap.fromTo(
            el,
            { opacity: 0, y: 5 },
            { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }
          );
        } else {
          gsap.fromTo(
            el,
            { opacity: 0 },
            { opacity: 1, duration: 0.2, ease: "power1.out" }
          );
        }
      }
    }, [isVisible, animation]);

    useEffect(() => {
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }, []);

    const positionClasses = {
      top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
      bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
      left: "right-full top-1/2 -translate-y-1/2 mr-2",
      right: "left-full top-1/2 -translate-y-1/2 ml-2",
    };

    const arrowPositionClasses = {
      top: "top-full left-1/2 -translate-x-1/2 border-t-current border-x-transparent border-b-transparent border-[5px]",
      bottom: "bottom-full left-1/2 -translate-x-1/2 border-b-current border-x-transparent border-t-transparent border-[5px]",
      left: "left-full top-1/2 -translate-y-1/2 border-l-current border-y-transparent border-r-transparent border-[5px]",
      right: "right-full top-1/2 -translate-y-1/2 border-r-current border-y-transparent border-l-transparent border-[5px]",
    };

    const arrowColorClass =
      variant === "light"
        ? "text-white"
        : variant === "primary"
        ? "text-orange-500"
        : variant === "peach"
        ? "text-orange-100 dark:text-orange-950"
        : "text-stone-900";

    const triggerHandlers =
      trigger === "hover"
        ? {
            onMouseEnter: showTooltip,
            onMouseLeave: hideTooltip,
            onFocus: showTooltip,
            onBlur: hideTooltip,
          }
        : {
            onClick: toggleTooltip,
          };

    return (
      <div className="relative inline-flex items-center justify-center" {...triggerHandlers}>
        {children}
        {isVisible && (
          <div
            ref={(node) => {
              tooltipRef.current = node;
              if (typeof ref === "function") ref(node);
              else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
            }}
            role="tooltip"
            className={cn(
              tooltipVariants({ variant }),
              positionClasses[position],
              className
            )}
            {...props}
          >
            {content}
            {arrow && (
              <span
                className={cn(
                  "absolute w-0 h-0 pointer-events-none",
                  arrowPositionClasses[position],
                  arrowColorClass
                )}
              />
            )}
          </div>
        )}
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";
