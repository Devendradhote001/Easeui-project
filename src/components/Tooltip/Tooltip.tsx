import React, { useState, useRef, useEffect } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const tooltipVariants = cva(
  "absolute z-50 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 rounded shadow-md transition-all duration-200 pointer-events-none whitespace-nowrap",
  {
    variants: {
      position: {
        top: "bottom-full left-1/2 mb-2",
        bottom: "top-full left-1/2 mt-2",
        left: "right-full top-1/2 mr-2",
        right: "left-full top-1/2 ml-2",
      },
    },
    defaultVariants: {
      position: "top",
    },
  }
);

export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "content">, VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  children: React.ReactNode;
  delay?: number;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  ({ className, position, content, children, delay = 200, ...props }, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showTooltip = () => {
      timeoutRef.current = setTimeout(() => {
        setIsVisible(true);
      }, delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setIsVisible(false);
    };

    useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, []);

    // Get transform styles for nice animation based on position
    const getTransform = () => {
      if (!isVisible) {
        switch(position) {
          case 'top': return 'translateY(5px) translateX(-50%)';
          case 'bottom': return 'translateY(-5px) translateX(-50%)';
          case 'left': return 'translateX(5px) translateY(-50%)';
          case 'right': return 'translateX(-5px) translateY(-50%)';
          default: return 'translateY(5px) translateX(-50%)';
        }
      }
      switch(position) {
        case 'top': 
        case 'bottom': 
          return 'translateY(0) translateX(-50%)';
        case 'left': 
        case 'right': 
          return 'translateX(0) translateY(-50%)';
        default: return 'translateY(0) translateX(-50%)';
      }
    };

    return (
      <div
        className="relative inline-flex"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
      >
        {children}
        <div
          ref={ref}
          className={cn(
            tooltipVariants({ position }),
            isVisible ? "opacity-100" : "opacity-0",
            className
          )}
          style={{
            transform: getTransform(),
          }}
          {...props}
        >
          {content}
          <div
            className={cn(
              "absolute w-2 h-2 bg-slate-900 rotate-45",
              position === "top" && "top-full left-1/2 -translate-x-1/2 -mt-1",
              position === "bottom" && "bottom-full left-1/2 -translate-x-1/2 -mb-1",
              position === "left" && "left-full top-1/2 -translate-y-1/2 -ml-1",
              position === "right" && "right-full top-1/2 -translate-y-1/2 -mr-1"
            )}
          />
        </div>
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";
export { Tooltip, tooltipVariants };
