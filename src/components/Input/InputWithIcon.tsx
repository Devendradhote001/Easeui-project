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
  ({ icon, iconPosition = "left", className, iconColor = "#9ca3af", animated = true, label, ...props }, ref) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const iconRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (!animated || !iconRef.current || !wrapperRef.current) return;
      const input = wrapperRef.current.querySelector("input");
      const onFocus = () => gsap.to(iconRef.current, { scale: 1.15, color: "#3b82f6", duration: 0.15 });
      const onBlur = () => gsap.to(iconRef.current, { scale: 1, color: iconColor, duration: 0.25 });
      input?.addEventListener("focus", onFocus);
      input?.addEventListener("blur", onBlur);
      return () => {
        input?.removeEventListener("focus", onFocus);
        input?.removeEventListener("blur", onBlur);
      };
    }, [animated, iconColor]);

    const iconBase = "absolute pointer-events-none";
    const iconPos = label
      ? "bottom-0 h-10 flex items-center"
      : "top-1/2 -translate-y-1/2";

    return (
      <div ref={wrapperRef} className="relative w-full">
        {icon && iconPosition === "left" && (
          <div ref={iconRef} className={cn(iconBase, iconPos, "left-3")} style={{ color: iconColor }}>
            {icon}
          </div>
        )}

        <Input
          ref={ref}
          label={label}
          {...props}
          className={cn(iconPosition === "left" ? "pl-10" : "pr-10", className)}
        />

        {icon && iconPosition === "right" && (
          <div ref={iconRef} className={cn(iconBase, iconPos, "right-3")} style={{ color: iconColor }}>
            {icon}
          </div>
        )}
      </div>
    );
  }
);

InputWithIcon.displayName = "InputWithIcon";
