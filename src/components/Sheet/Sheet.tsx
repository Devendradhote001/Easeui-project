import React, { useEffect, useRef } from "react";
import { cn } from "@/libs/utils";
import { X } from "lucide-react";
import gsap from "gsap";

export interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onClose: () => void;
  position?: "left" | "right" | "top" | "bottom";
  title?: string;
  description?: string;
  footer?: React.ReactNode;
}

export const Sheet: React.FC<SheetProps> = ({
  open,
  onClose,
  position = "right",
  title,
  description,
  footer,
  children,
  className,
  ...props
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      if (overlayRef.current && panelRef.current) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: "power2.out" }
        );

        const xVal = position === "left" ? "-100%" : position === "right" ? "100%" : "0%";
        const yVal = position === "top" ? "-100%" : position === "bottom" ? "100%" : "0%";

        gsap.fromTo(
          panelRef.current,
          { x: xVal, y: yVal },
          { x: "0%", y: "0%", duration: 0.35, ease: "power3.out" }
        );
      }
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open, position]);

  const handleClose = () => {
    if (panelRef.current && overlayRef.current) {
      const xVal = position === "left" ? "-100%" : position === "right" ? "100%" : "0%";
      const yVal = position === "top" ? "-100%" : position === "bottom" ? "100%" : "0%";

      gsap.to(overlayRef.current, { opacity: 0, duration: 0.2, ease: "power2.in" });
      gsap.to(panelRef.current, {
        x: xVal,
        y: yVal,
        duration: 0.25,
        ease: "power3.in",
        onComplete: () => {
          onClose();
        },
      });
    } else {
      onClose();
    }
  };

  if (!open) return null;

  const positionClasses = {
    right: "fixed inset-y-0 right-0 w-full max-w-md border-l",
    left: "fixed inset-y-0 left-0 w-full max-w-md border-r",
    top: "fixed inset-x-0 top-0 h-auto max-h-[85vh] border-b",
    bottom: "fixed inset-x-0 bottom-0 h-auto max-h-[85vh] border-t rounded-t-3xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        ref={overlayRef}
        onClick={handleClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity cursor-pointer"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        className={cn(
          "z-50 flex flex-col bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 shadow-2xl p-6 overflow-y-auto text-left",
          positionClasses[position],
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800">
          <div>
            {title && <h3 className="font-bold text-lg text-stone-900 dark:text-stone-50">{title}</h3>}
            {description && (
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close sheet"
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 py-4">{children}</div>

        {footer && (
          <div className="pt-4 border-t border-stone-100 dark:border-stone-800 mt-auto">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
