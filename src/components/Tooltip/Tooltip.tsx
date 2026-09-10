import React, { useEffect, useRef, useState, useId } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import gsap from "gsap";

export type TooltipPlacement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

export type TooltipTrigger = "hover" | "focus" | "click";

const tooltipVariants = cva(
  "absolute z-50 max-w-[300px] rounded-md px-3 py-1.5 text-xs font-medium shadow-md",
  {
    variants: {
      variant: {
        dark: "bg-slate-900 text-white",
        light: "bg-white text-gray-900 border border-gray-200",
        primary: "bg-indigo-600 text-white",
      },
    },
    defaultVariants: {
      variant: "dark",
    },
  }
);

const placementClasses: Record<TooltipPlacement, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  "top-start": "bottom-full left-0 mb-2",
  "top-end": "bottom-full right-0 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  "bottom-start": "top-full left-0 mt-2",
  "bottom-end": "top-full right-0 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  "left-start": "right-full top-0 mr-2",
  "left-end": "right-full bottom-0 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
  "right-start": "left-full top-0 ml-2",
  "right-end": "left-full bottom-0 ml-2",
};

const arrowColorClasses: Record<NonNullable<VariantProps<typeof tooltipVariants>["variant"]>, string> = {
  dark: "bg-slate-900",
  light: "bg-white border-r border-b border-gray-200",
  primary: "bg-indigo-600",
};

const arrowPlacementClasses: Record<TooltipPlacement, string> = {
  top: "top-full left-1/2 -translate-x-1/2 -mt-1",
  "top-start": "top-full left-3 -mt-1",
  "top-end": "top-full right-3 -mt-1",
  bottom: "bottom-full left-1/2 -translate-x-1/2 -mb-1",
  "bottom-start": "bottom-full left-3 -mb-1",
  "bottom-end": "bottom-full right-3 -mb-1",
  left: "left-full top-1/2 -translate-y-1/2 -ml-1",
  "left-start": "left-full top-3 -ml-1",
  "left-end": "left-full bottom-3 -ml-1",
  right: "right-full top-1/2 -translate-y-1/2 -mr-1",
  "right-start": "right-full top-3 -mr-1",
  "right-end": "right-full bottom-3 -mr-1",
};

interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "content">,
    VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  children: React.ReactNode;
  placement?: TooltipPlacement;
  trigger?: TooltipTrigger;
  /** Controlled visibility. Pair with onOpen/onClose. */
  open?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  /** Delay (ms) before showing. Default 100. */
  enterDelay?: number;
  /** Delay (ms) before hiding. Default 0. */
  leaveDelay?: number;
  /** When false (default), the pointer can move onto the tooltip itself
   * (e.g. to select its text) without it closing. */
  disableInteractive?: boolean;
  /** Tooltip follows the cursor instead of anchoring to a fixed placement. */
  followCursor?: boolean;
  showArrow?: boolean;
  /** Prevent the tooltip text from wrapping. */
  noWrap?: boolean;
  /** Extra classes applied to the tooltip bubble (e.g. to control width). */
  tooltipClassName?: string;
  disabled?: boolean;
}

const Tooltip = React.forwardRef<HTMLSpanElement, TooltipProps>(
  (
    {
      className,
      content,
      variant,
      placement = "top",
      trigger = "hover",
      open,
      onOpen,
      onClose,
      enterDelay = 100,
      leaveDelay = 0,
      disableInteractive = false,
      followCursor = false,
      showArrow = true,
      noWrap = false,
      tooltipClassName,
      disabled = false,
      children,
      ...props
    },
    ref
  ) => {
    const isControlled = open !== undefined;
    const [internalVisible, setInternalVisible] = useState(false);
    const visible = isControlled ? open : internalVisible;

    const tooltipRef = useRef<HTMLDivElement | null>(null);
    const wrapperRef = useRef<HTMLSpanElement | null>(null);
    const showTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
    const tooltipId = useId();

    useEffect(() => {
      if (visible && tooltipRef.current) {
        gsap.fromTo(
          tooltipRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.15, ease: "power2.out" }
        );
      }
    }, [visible]);

    useEffect(() => {
      return () => {
        if (showTimeout.current) clearTimeout(showTimeout.current);
        if (hideTimeout.current) clearTimeout(hideTimeout.current);
      };
    }, []);

    const open_ = () => {
      if (disabled) return;
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
      showTimeout.current = setTimeout(() => {
        if (!isControlled) setInternalVisible(true);
        onOpen?.();
      }, enterDelay);
    };

    const close_ = () => {
      if (showTimeout.current) clearTimeout(showTimeout.current);
      hideTimeout.current = setTimeout(() => {
        if (!isControlled) setInternalVisible(false);
        onClose?.();
      }, leaveDelay);
    };

    // Click-to-toggle: close when clicking anywhere outside the trigger/tooltip.
    useEffect(() => {
      if (trigger !== "click" || !visible) return;
      const handleClickOutside = (e: MouseEvent) => {
        const target = e.target as Node;
        if (
          wrapperRef.current?.contains(target) ||
          tooltipRef.current?.contains(target)
        )
          return;
        if (!isControlled) setInternalVisible(false);
        onClose?.();
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [trigger, visible, isControlled, onClose]);

    const handleMouseMove = (e: React.MouseEvent) => {
      if (!followCursor) return;
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const triggerHandlers: React.HTMLAttributes<HTMLSpanElement> = {};
    if (trigger === "hover") {
      triggerHandlers.onMouseEnter = open_;
      triggerHandlers.onMouseLeave = close_;
      triggerHandlers.onFocus = open_;
      triggerHandlers.onBlur = close_;
      if (followCursor) triggerHandlers.onMouseMove = handleMouseMove;
    } else if (trigger === "focus") {
      triggerHandlers.onFocus = open_;
      triggerHandlers.onBlur = close_;
    } else if (trigger === "click") {
      triggerHandlers.onClick = () => (visible ? close_() : open_());
    }

    const tooltipInteractiveHandlers = disableInteractive
      ? {}
      : {
          onMouseEnter: () => {
            if (hideTimeout.current) clearTimeout(hideTimeout.current);
          },
          onMouseLeave: close_,
        };

    return (
      <span
        ref={(node) => {
          wrapperRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLSpanElement | null>).current = node;
        }}
        className={cn("relative inline-flex", className)}
        aria-describedby={visible ? tooltipId : undefined}
        {...triggerHandlers}
        {...props}
      >
        {children}
        {visible && (
          <div
            id={tooltipId}
            ref={tooltipRef}
            role="tooltip"
            className={cn(
              tooltipVariants({ variant }),
              !followCursor && placementClasses[placement],
              followCursor && "fixed",
              disableInteractive ? "pointer-events-none" : "pointer-events-auto",
              noWrap ? "whitespace-nowrap" : "whitespace-normal",
              tooltipClassName
            )}
            style={followCursor ? { left: cursorPos.x + 12, top: cursorPos.y + 16 } : undefined}
            {...tooltipInteractiveHandlers}
          >
            {content}
            {showArrow && !followCursor && (
              <span
                className={cn(
                  "absolute w-2 h-2 rotate-45",
                  arrowColorClasses[variant ?? "dark"],
                  arrowPlacementClasses[placement]
                )}
              />
            )}
          </div>
        )}
      </span>
    );
  }
);

Tooltip.displayName = "Tooltip";
export { Tooltip, tooltipVariants };
