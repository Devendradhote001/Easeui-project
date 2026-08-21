import React, { useEffect, useRef } from "react";
import { Input, type InputProps } from "./Input";
import { cn } from "@/libs/utils";
import gsap from "gsap";

type Props = InputProps & {
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  iconColor?: string;
  animated?: boolean;
};

export const InputWithIcon = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      icon,
      iconPosition = "left",
      className,
      iconColor = "#a8a29e",
      animated = true,
      ...props
    },
    ref
  ) => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const iconRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      if (!animated || !iconRef.current || !wrapperRef.current) return;
      const input = wrapperRef.current.querySelector("input");

      const handleFocus = () => {
        gsap.to(iconRef.current, {
          scale: 1.15,
          y: 0,
          color: "#ea580c",
          duration: 0.15,
          ease: "power2.out",
        });
      };
      const handleBlur = () => {
        gsap.to(iconRef.current, {
          scale: 1,
          y: 0,
          color: iconColor,
          duration: 0.25,
          ease: "power2.out",
        });
      };

      input?.addEventListener("focus", handleFocus);
      input?.addEventListener("blur", handleBlur);

      return () => {
        input?.removeEventListener("focus", handleFocus);
        input?.removeEventListener("blur", handleBlur);
      };
    }, [animated, iconColor]);

    const paddingClass = icon
      ? iconPosition === "left"
        ? "pl-11"
        : "pr-11"
      : "";

    const iconTopClass = props.label ? "top-[calc(50%+12px)]" : "top-1/2";

    return (
      <div ref={wrapperRef} className="relative w-full text-left">
        {icon && iconPosition === "left" && (
          <div
            ref={iconRef}
            className={cn(
              "absolute left-3.5 -translate-y-1/2 text-stone-400 transition-all duration-200 pointer-events-none z-10",
              iconTopClass,
              animated && "will-change-transform will-change-color"
            )}
            style={{ color: iconColor }}
          >
            {icon}
          </div>
        )}

        <Input
          ref={ref}
          {...props}
          className={cn(paddingClass, className)}
        />

        {icon && iconPosition === "right" && (
          <div
            ref={iconRef}
            className={cn(
              "absolute right-3.5 -translate-y-1/2 text-stone-400 transition-all duration-200 pointer-events-none z-10",
              iconTopClass,
              animated && "will-change-transform will-change-color"
            )}
            style={{ color: iconColor }}
          >
            {icon}
          </div>
        )}
      </div>
    );
  }
);

InputWithIcon.displayName = "InputWithIcon";
