import React, { useState, useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, Sparkles, X } from "lucide-react";
import gsap from "gsap";

const toastVariants = cva(
  "pointer-events-auto flex items-start gap-3 w-full max-w-sm rounded-2xl border p-4 shadow-xl backdrop-blur-md transition-all duration-300",
  {
    variants: {
      variant: {
        peach: "bg-white/95 text-stone-900 border-orange-200 shadow-orange-500/10 dark:bg-stone-900/95 dark:text-stone-100 dark:border-orange-900/60",
        success: "bg-white/95 text-stone-900 border-emerald-200 shadow-emerald-500/10 dark:bg-stone-900/95 dark:text-stone-100 dark:border-emerald-800",
        error: "bg-white/95 text-stone-900 border-red-200 shadow-red-500/10 dark:bg-stone-900/95 dark:text-stone-100 dark:border-red-800",
        warning: "bg-white/95 text-stone-900 border-amber-200 shadow-amber-500/10 dark:bg-stone-900/95 dark:text-stone-100 dark:border-amber-800",
        info: "bg-white/95 text-stone-900 border-blue-200 shadow-blue-500/10 dark:bg-stone-900/95 dark:text-stone-100 dark:border-blue-800",
      },
    },
    defaultVariants: {
      variant: "peach",
    },
  }
);

const toastIcons = {
  peach: <Sparkles size={18} className="text-orange-500 shrink-0" />,
  success: <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />,
  error: <AlertCircle size={18} className="text-red-500 shrink-0" />,
  warning: <AlertTriangle size={18} className="text-amber-500 shrink-0" />,
  info: <Info size={18} className="text-blue-500 shrink-0" />,
};

export interface ToastProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "id">,
    VariantProps<typeof toastVariants> {
  id?: string | number;
  title: string;
  description?: string;
  duration?: number;
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const Toast: React.FC<ToastProps> = ({
  title,
  description,
  variant = "peach",
  duration = 4000,
  onClose,
  action,
  className,
  id,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const toastRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (toastRef.current) {
      gsap.fromTo(
        toastRef.current,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "power2.out" }
      );
    }

    if (duration > 0) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleDismiss = () => {
    if (toastRef.current) {
      gsap.to(toastRef.current, {
        opacity: 0,
        y: -10,
        scale: 0.95,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          setIsVisible(false);
          onClose?.();
        },
      });
    } else {
      setIsVisible(false);
      onClose?.();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      ref={toastRef}
      id={id !== undefined ? String(id) : undefined}
      role="alert"
      className={cn(toastVariants({ variant }), className)}
      {...props}
    >
      <div className="mt-0.5">{toastIcons[variant || "peach"]}</div>

      <div className="flex-1 space-y-1 text-left">
        <h5 className="font-bold text-xs sm:text-sm text-stone-900 dark:text-stone-100">{title}</h5>
        {description && (
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">{description}</p>
        )}
        {action && (
          <button
            type="button"
            onClick={action.onClick}
            className="mt-2 text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline cursor-pointer"
          >
            {action.label}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss notification"
        className="shrink-0 p-1 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors cursor-pointer"
      >
        <X size={14} />
      </button>
    </div>
  );
};
