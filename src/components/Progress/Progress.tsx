import React, { useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import gsap from "gsap";

const progressVariants = cva(
  "relative w-full overflow-hidden rounded-full bg-stone-200/80 dark:bg-stone-800/90 border border-stone-300/60 dark:border-stone-700/80 shadow-inner transition-all",
  {
    variants: {
      size: {
        sm: "h-2",
        md: "h-3",
        lg: "h-4",
        xl: "h-6",
      },
      variant: {
        primary: "text-orange-500",
        peach: "text-amber-500",
        success: "text-emerald-500",
        info: "text-blue-500",
        destructive: "text-red-500",
      },
    },
    defaultVariants: {
      size: "md",
      variant: "primary",
    },
  }
);

const barGradients = {
  primary: "bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 shadow-sm shadow-orange-500/40",
  peach: "bg-gradient-to-r from-orange-400 via-amber-400 to-peach-accent shadow-sm shadow-amber-500/40",
  success: "bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 shadow-sm shadow-emerald-500/40",
  info: "bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 shadow-sm shadow-blue-500/40",
  destructive: "bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 shadow-sm shadow-red-500/40",
};

export interface ProgressProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressVariants> {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  striped?: boolean;
  indeterminate?: boolean;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value = 0,
      max = 100,
      size = "md",
      variant = "primary",
      label,
      showValue = false,
      striped = false,
      indeterminate = false,
      className,
      ...props
    },
    ref
  ) => {
    const barRef = useRef<HTMLDivElement | null>(null);
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    useEffect(() => {
      if (barRef.current && !indeterminate) {
        gsap.to(barRef.current, {
          width: `${percentage}%`,
          duration: 0.45,
          ease: "power2.out",
        });
      }
    }, [percentage, indeterminate]);

    return (
      <div className="w-full space-y-1.5 text-left" ref={ref} {...props}>
        {(label || showValue) && (
          <div className="flex justify-between items-center text-xs font-bold text-stone-800 dark:text-stone-200">
            <span>{label}</span>
            {showValue && <span>{Math.round(percentage)}%</span>}
          </div>
        )}

        <div className={cn(progressVariants({ size, variant }), className)}>
          {indeterminate ? (
            <div
              className={cn(
                "h-full w-2/5 rounded-full",
                barGradients[variant || "primary"]
              )}
              style={{
                animation: "indeterminatePulse 1.4s ease-in-out infinite",
              }}
            />
          ) : (
            <div
              ref={barRef}
              className={cn(
                "h-full rounded-full transition-all duration-300 relative overflow-hidden flex items-center justify-end",
                barGradients[variant || "primary"],
                striped && "bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]"
              )}
              style={{ width: `${percentage}%` }}
            >
              {size === "xl" && percentage > 18 && (
                <span className="pr-3 text-[10px] font-black text-white leading-none drop-shadow-xs">
                  {Math.round(percentage)}%
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
);
Progress.displayName = "Progress";

export interface CircularProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  variant?: "primary" | "peach" | "success" | "destructive";
  showValue?: boolean;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value = 0,
  max = 100,
  size = 72,
  strokeWidth = 6,
  variant = "primary",
  showValue = true,
  className,
  ...props
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const strokeColor =
    variant === "success"
      ? "#10b981"
      : variant === "destructive"
      ? "#ef4444"
      : variant === "peach"
      ? "#fb923c"
      : "#ea580c";

  return (
    <div
      className={cn("relative inline-flex items-center justify-center select-none", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-stone-200 dark:text-stone-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      {showValue && (
        <span className="absolute text-xs font-black text-stone-900 dark:text-stone-100">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
};
