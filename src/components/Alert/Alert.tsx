import React, { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Sparkles,
  X,
} from "lucide-react";

const alertVariants = cva(
  "relative w-full rounded-2xl border p-4 text-left transition-all duration-200 flex items-start gap-3",
  {
    variants: {
      variant: {
        info: "bg-blue-50/80 border-blue-200 text-blue-900 dark:bg-blue-950/40 dark:border-blue-800 dark:text-blue-200",
        success:
          "bg-emerald-50/80 border-emerald-200 text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200",
        warning:
          "bg-amber-50/80 border-amber-200 text-amber-900 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200",
        destructive:
          "bg-red-50/80 border-red-200 text-red-900 dark:bg-red-950/40 dark:border-red-800 dark:text-red-200",
        peach:
          "bg-gradient-to-r from-orange-50 via-amber-50/70 to-rose-50/70 border-orange-200 text-orange-950 dark:from-orange-950/50 dark:via-stone-900 dark:to-stone-950 dark:border-orange-800 dark:text-orange-100",
      },
    },
    defaultVariants: {
      variant: "peach",
    },
  }
);

const defaultIcons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  destructive: AlertOctagon,
  peach: Sparkles,
};

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  closable?: boolean;
  onClose?: () => void;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      title,
      description,
      children,
      variant = "peach",
      icon,
      closable = false,
      onClose,
      className,
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    const IconComp = defaultIcons[variant || "peach"];

    const handleClose = () => {
      setVisible(false);
      onClose?.();
    };

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        <div className="shrink-0 mt-0.5">
          {icon || <IconComp size={18} />}
        </div>

        <div className="flex-1 space-y-1">
          {title && <h5 className="font-bold text-sm leading-tight">{title}</h5>}
          {description && (
            <p className="text-xs leading-relaxed opacity-90">{description}</p>
          )}
          {children}
        </div>

        {closable && (
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close alert"
            className="shrink-0 -mr-1 -mt-1 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <X size={14} />
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = "Alert";
