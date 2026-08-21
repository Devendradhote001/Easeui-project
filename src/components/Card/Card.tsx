import React, { useRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { hoverAnimations } from "@/libs/animations/hoverAnimation";
import gsap from "gsap";

const cardVariants = cva(
  "rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden text-left",
  {
    variants: {
      variant: {
        light:
          "bg-white text-stone-900 border border-stone-200 shadow-xs hover:shadow-md hover:border-orange-300 dark:bg-stone-900 dark:text-stone-100 dark:border-stone-800 dark:hover:border-orange-900/60",
        dark: "bg-stone-900 text-white border border-stone-800 shadow-md hover:shadow-lg dark:bg-stone-950 dark:border-stone-800",
        peach:
          "bg-gradient-to-br from-orange-50/90 via-amber-50/60 to-rose-50/60 border border-orange-200 text-stone-900 shadow-xs dark:from-orange-950/50 dark:via-stone-900 dark:to-stone-950 dark:border-orange-900/60 dark:text-orange-100",
        outline:
          "border border-stone-300 bg-transparent text-stone-900 dark:border-stone-700 dark:text-stone-100 hover:border-orange-400 dark:hover:border-orange-500",
      },
      size: {
        sm: "p-4 text-sm",
        md: "p-6 text-base",
        lg: "p-8 text-lg",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "md",
    },
  }
);

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
  title?: string;
  description?: string;
  image?: string;
  ratio?: "square" | "16:9" | "4:3";
  footer?: React.ReactNode;
  animate?: boolean;
  hoverAnimation?: keyof typeof hoverAnimations;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      asChild = false,
      title,
      description,
      children,
      className,
      variant = "light",
      image,
      ratio = "16:9",
      size,
      footer,
      animate = true,
      hoverAnimation = "none",
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "div";
    const cardRef = useRef<HTMLDivElement | null>(null);

    const handleMouseEnter = () => {
      const el = cardRef.current;
      if (!el) return;
      hoverAnimations[hoverAnimation]?.(el);
    };

    const handleMouseLeave = () => {
      const el = cardRef.current;
      if (!el) return;
      hoverAnimations.reset(el);
    };

    const handleMouseDown = () => {
      const el = cardRef.current;
      if (!el) return;
      gsap.to(el, { scale: 0.98, duration: 0.1, ease: "power1.inOut" });
    };

    const handleMouseUp = () => {
      const el = cardRef.current;
      if (!el) return;
      gsap.to(el, { scale: 1.01, duration: 0.15, ease: "back.out(2)" });
    };

    const imageRatio =
      ratio === "16:9"
        ? "aspect-video"
        : ratio === "4:3"
        ? "aspect-[4/3]"
        : "aspect-square";

    const titleColorClass =
      variant === "dark"
        ? "text-white"
        : "text-stone-900 dark:text-stone-50";

    const descColorClass =
      variant === "dark"
        ? "text-stone-300"
        : "text-stone-600 dark:text-stone-300";

    const footerBorderClass =
      variant === "dark"
        ? "border-stone-800"
        : "border-stone-100 dark:border-stone-800";

    return (
      <Comp
        ref={(node) => {
          cardRef.current = node as HTMLDivElement;
          if (typeof ref === "function") ref(node as HTMLDivElement);
          else if (ref) ref.current = node as HTMLDivElement;
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        className={cn(cardVariants({ variant, size }), className)}
        role="article"
        tabIndex={0}
        {...props}
      >
        {image && (
          <div className={`${imageRatio} mb-4 -mx-4 -mt-4 sm:-mx-6 sm:-mt-6 overflow-hidden`}>
            <img
              src={image}
              alt={title || "Card image"}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        )}

        {title && (
          <h3 className={cn("font-bold text-lg mb-1.5", titleColorClass)}>{title}</h3>
        )}

        {description && (
          <p className={cn("text-sm leading-relaxed mb-4", descColorClass)}>{description}</p>
        )}

        {children}

        {footer && <div className={cn("mt-4 pt-3 border-t", footerBorderClass)}>{footer}</div>}
      </Comp>
    );
  }
);

Card.displayName = "Card";
export { Card, cardVariants };
