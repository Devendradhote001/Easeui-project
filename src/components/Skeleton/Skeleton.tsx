import React from "react";
import { cn } from "@/libs/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "rectangle" | "circle" | "text";
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = "rectangle", ...props }, ref) => {
    const variantClass =
      variant === "circle"
        ? "rounded-full"
        : variant === "text"
        ? "h-4 rounded-md w-full"
        : "rounded-xl";

    return (
      <div
        ref={ref}
        className={cn(
          "animate-pulse bg-stone-200 dark:bg-stone-800 relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent dark:before:via-white/10",
          variantClass,
          className
        )}
        {...props}
      />
    );
  }
);

Skeleton.displayName = "Skeleton";
