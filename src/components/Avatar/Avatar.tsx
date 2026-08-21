import React, { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const avatarFrameVariants = cva(
  "relative inline-flex shrink-0 select-none font-semibold text-stone-700 dark:text-stone-200 transition-transform",
  {
    variants: {
      size: {
        xs: "h-6 w-6 text-[10px]",
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
        xl: "h-16 w-16 text-lg font-bold",
      },
      shape: {
        circle: "rounded-full",
        square: "rounded-xl",
      },
    },
    defaultVariants: {
      size: "md",
      shape: "circle",
    },
  }
);

const shapeClasses = {
  circle: "rounded-full",
  square: "rounded-xl",
};

const statusColors = {
  online: "bg-emerald-500",
  offline: "bg-stone-400",
  busy: "bg-red-500",
  away: "bg-amber-500",
};

export interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarFrameVariants> {
  src?: string;
  alt?: string;
  fallback?: string;
  status?: "online" | "offline" | "busy" | "away";
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      fallback,
      size = "md",
      shape = "circle",
      status,
      className,
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false);

    const getInitials = (name?: string) => {
      if (!name) return "";
      return name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    };

    const displayFallback = fallback || getInitials(alt) || "?";

    const statusSizeClass =
      size === "xs"
        ? "h-2 w-2 ring-1"
        : size === "sm"
        ? "h-2.5 w-2.5 ring-2"
        : size === "xl"
        ? "h-4 w-4 ring-2"
        : "h-3 w-3 ring-2";

    const activeShape = shape || "circle";

    return (
      <div
        ref={ref}
        className={cn(avatarFrameVariants({ size, shape }), className)}
        {...props}
      >
        <div
          className={cn(
            "w-full h-full overflow-hidden flex items-center justify-center bg-stone-200 dark:bg-stone-800",
            shapeClasses[activeShape]
          )}
        >
          {src && !imageError ? (
            <img
              src={src}
              alt={alt || "Avatar"}
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center font-bold">
              {displayFallback}
            </span>
          )}
        </div>

        {status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 rounded-full ring-2 ring-white dark:ring-stone-900 shadow-xs z-10",
              statusSizeClass,
              statusColors[status]
            )}
          />
        )}
      </div>
    );
  }
);
Avatar.displayName = "Avatar";

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  max?: number;
  spacing?: "tight" | "normal" | "relaxed";
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  children,
  max = 4,
  spacing = "tight",
  className,
  ...props
}) => {
  const childArray = React.Children.toArray(children);
  const visibleAvatars = childArray.slice(0, max);
  const remainingCount = childArray.length - max;

  const spacingClass =
    spacing === "tight"
      ? "-space-x-3"
      : spacing === "relaxed"
      ? "-space-x-1"
      : "-space-x-2";

  return (
    <div
      className={cn("flex items-center", spacingClass, className)}
      {...props}
    >
      {visibleAvatars.map((child, index) => (
        <div
          key={index}
          className="relative ring-2 ring-white dark:ring-stone-900 rounded-full transition-transform hover:z-10 hover:scale-110"
        >
          {child}
        </div>
      ))}
      {remainingCount > 0 && (
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-200 text-xs font-bold ring-2 ring-white dark:ring-stone-900">
          +{remainingCount}
        </div>
      )}
    </div>
  );
};
