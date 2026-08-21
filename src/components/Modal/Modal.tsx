import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import React from "react";
import { cn } from "@/libs/utils";

const modalVariants = cva(
  "fixed inset-0 flex items-center justify-center z-50 transition-all duration-300",
  {
    variants: {
      variant: {
        light:
          "bg-white text-stone-900 shadow-2xl border border-stone-200 dark:bg-stone-900 dark:text-stone-100 dark:border-stone-800",
        dark: "bg-stone-900 text-white shadow-2xl border border-stone-800",
        outline:
          "bg-white/90 dark:bg-stone-900/90 border border-orange-300/80 text-stone-900 dark:border-orange-800/80 dark:text-stone-100 backdrop-blur-md shadow-2xl",
      },
      size: {
        sm: "w-[92%] max-w-sm p-5",
        md: "w-[92%] max-w-md p-6 sm:p-7",
        lg: "w-[92%] max-w-lg p-7 sm:p-8",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "md",
    },
  }
);

interface ModalProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof modalVariants> {
  asChild?: boolean;
  isOpen?: boolean;
  title?: string;
  description?: string;
  onClose?: () => void;
  onDone?: () => void;
  doneText?: string;
  closeText?: string;
  children?: React.ReactNode;
}

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      asChild = false,
      title,
      description,
      children,
      className,
      isOpen = false,
      onClose,
      onDone,
      doneText = "Done",
      closeText = "Close",
      variant,
      size,
      ...props
    },
    ref
  ) => {
    if (!isOpen) return null;
    const Comp = asChild ? Slot : "div";

    return (
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
          onClick={onClose}
        />

        <Comp
          ref={ref}
          className={cn(
            modalVariants({ variant, size }),
            "relative rounded-2xl transform scale-100 transition-all duration-300 animate-fadeIn",
            className
          )}
          {...props}
        >
          <div>
            {title && (
              <h3 className="text-xl font-bold mb-2 text-stone-900 dark:text-stone-50">
                {title}
              </h3>
            )}

            {description && (
              <p className="text-stone-600 dark:text-stone-300 text-sm mb-5 leading-relaxed">
                {description}
              </p>
            )}

            <div className="mb-6">{children}</div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm rounded-xl font-semibold border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
              >
                {closeText}
              </button>

              <button
                type="button"
                onClick={onDone}
                className="px-5 py-2 text-sm rounded-xl text-white font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-sm shadow-orange-500/20 transition-all cursor-pointer"
              >
                {doneText}
              </button>
            </div>
          </div>
        </Comp>
      </div>
    );
  }
);

Modal.displayName = "Modal";
export { Modal, modalVariants };
