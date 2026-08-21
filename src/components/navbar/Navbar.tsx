import { Slot } from "@radix-ui/react-slot";
import React, { forwardRef, useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";
import { hoverAnimations } from "@/libs/animations/hoverAnimation";
import gsap from "gsap";
import { Button } from "../Button";

const navbarVariants = cva(
  `w-full flex items-center justify-between px-4 sm:px-6 py-3 rounded-2xl border transition-all`,
  {
    variants: {
      variant: {
        dark: "bg-stone-900 text-white border-stone-800 shadow-md",
        light: "bg-white text-stone-800 shadow-xs border-stone-200 dark:bg-stone-900 dark:text-stone-100 dark:border-stone-800",
        primary: "bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white border-orange-600 shadow-sm shadow-orange-500/20",
        glass: "backdrop-blur-md bg-white/60 dark:bg-stone-900/60 text-stone-800 dark:text-white border border-stone-200/60 dark:border-stone-800/80 shadow-xs",
      },
      size: {
        default: "min-h-16",
        sm: "min-h-12 py-2",
        lg: "min-h-20 py-4",
        xl: "min-h-24 py-5",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "default",
    },
  }
);

interface NavbarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof navbarVariants> {
  asChild?: boolean;
  logo?: React.ReactNode;
  links?: Array<{ label: string; href?: string; onClick?: () => void }>;
  actions?: React.ReactNode;
  animation?: keyof typeof entranceAnimations;
  hoverAnimation?: keyof typeof hoverAnimations;
}

const Navbar = forwardRef<HTMLElement, NavbarProps>(
  (
    {
      className,
      variant,
      size,
      logo,
      links,
      actions,
      children,
      asChild = false,
      animation = "fadeIn",
      hoverAnimation = "none",
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "nav";
    const navbarRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
      if (!navbarRef.current || animation === "none") return;
      entranceAnimations[animation]?.(navbarRef.current);
    }, [animation]);

    const handleMouseEnter = () => {
      if (!navbarRef.current) return;
      hoverAnimations[hoverAnimation]?.(navbarRef.current);
    };

    const handleMouseLeave = () => {
      if (!navbarRef.current) return;
      gsap.to(navbarRef.current, {
        scale: 1,
        rotation: 0,
        y: 0,
        duration: 0.1,
      });
    };

    const defaultContent = (
      <>
        <div className="font-bold text-lg sm:text-xl tracking-tight">
          {logo || "Logo"}
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links
            ? links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href || "#"}
                  onClick={link.onClick}
                  className="hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))
            : (
              <>
                <a href="#" className="hover:opacity-80 transition-opacity">Home</a>
                <a href="#" className="hover:opacity-80 transition-opacity">About</a>
                <a href="#" className="hover:opacity-80 transition-opacity">Features</a>
                <a href="#" className="hover:opacity-80 transition-opacity">Pricing</a>
              </>
            )}
        </div>
        <div>
          {actions || (
            <Button
              variant={variant === "primary" ? "dark" : "primary"}
              size="sm"
              hoverAnimation="none"
              animation="none"
            >
              Get Started
            </Button>
          )}
        </div>
      </>
    );

    return (
      <Comp
        ref={(node) => {
          navbarRef.current = node as HTMLElement;
          if (typeof ref === "function") ref(node as HTMLElement);
          else if (ref)
            (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        className={cn(navbarVariants({ variant, size }), className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children || defaultContent}
      </Comp>
    );
  }
);

Navbar.displayName = "Navbar";

export { Navbar, navbarVariants };
