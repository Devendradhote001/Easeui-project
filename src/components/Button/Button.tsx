import { Slot } from "@radix-ui/react-slot";
import React, { useEffect, useRef } from "react";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import { cn } from "@/libs/utils";
import gsap from "gsap";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";
import { hoverAnimations } from "@/libs/animations/hoverAnimation";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  onClick?: () => void;
  animation?: keyof typeof entranceAnimations;
  hoverAnimation?: keyof typeof hoverAnimations;
}

const buttonVariants = cva(
  `inline-flex items-center cursor-pointer justify-center rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 disabled:pointer-events-none disabled:opacity-50`,
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-sm shadow-orange-500/20 active:scale-98",
        secondary:
          "bg-orange-100 hover:bg-orange-200 text-orange-950 dark:bg-orange-950/70 dark:text-orange-200 dark:hover:bg-orange-900/80 active:scale-98",
        dark: "bg-stone-950 hover:bg-stone-800 text-white border border-stone-800 shadow-sm hover:shadow-md dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white dark:border-stone-200 active:scale-98",
        destructive: "bg-red-600 text-white hover:bg-red-700 active:scale-98 shadow-sm",
        ok: "bg-emerald-600 text-white hover:bg-emerald-700 active:scale-98 shadow-sm",
        ghost:
          "bg-transparent hover:bg-orange-50 text-stone-800 dark:text-stone-200 dark:hover:bg-stone-800/70 active:scale-98",
        link: "bg-transparent hover:bg-transparent text-orange-600 hover:text-orange-700 underline-offset-4 hover:underline dark:text-orange-400 font-semibold",
        outline:
          "bg-transparent hover:bg-orange-50/80 text-stone-800 border border-stone-300 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800/80 active:scale-98",
      },
      size: {
        default: "px-6 py-2.5",
        sm: "px-3.5 py-1.5 text-xs",
        lg: "px-8 py-3.5 text-base",
        xl: "px-10 py-4 text-lg",
        icon: "w-10 h-10 p-0",
        full: "w-full py-3",
        auto: "w-auto h-auto",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      animation = "fadeIn",
      hoverAnimation = "jiggle",
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const buttonRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
      const el = buttonRef.current;
      if (!el || animation === "none") return;
      entranceAnimations[animation]?.(el);
    }, [animation]);

    const handleMouseEnter = () => {
      const el = buttonRef.current;
      if (!el) return;
      hoverAnimations[hoverAnimation]?.(el);
    };

    const handleMouseLeave = () => {
      gsap.to(buttonRef.current, {
        scale: 1,
        rotation: 0,
        y: 0,
        duration: 0.3,
      });
    };

    const handleMouseDown = () => {
      gsap.to(buttonRef.current, { scale: 0.95, duration: 0.1 });
    };

    const handleMouseUp = () => {
      gsap.to(buttonRef.current, {
        scale: 1.02,
        duration: 0.15,
        ease: "back.out(2)",
      });
    };

    return (
      <Comp
        ref={(node) => {
          buttonRef.current = node as HTMLButtonElement;
          if (typeof ref === "function") ref(node as HTMLButtonElement);
          else if (ref)
            (ref as React.MutableRefObject<HTMLButtonElement | null>).current =
              node;
        }}
        className={cn(buttonVariants({ variant, size, className }))}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
export { Button, buttonVariants };
