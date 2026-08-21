import React, { useState, useRef, useEffect } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";

const accordionVariants = cva("w-full flex flex-col", {
  variants: {
    variant: {
      bordered:
        "border border-stone-200 rounded-2xl divide-y divide-stone-200 overflow-hidden bg-white shadow-xs dark:bg-stone-900 dark:border-stone-800 dark:divide-stone-800",
      separated: "gap-3",
      ghost: "divide-y divide-stone-100 dark:divide-stone-800",
    },
  },
  defaultVariants: {
    variant: "bordered",
  },
});

export interface AccordionItemData {
  id: string | number;
  title: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof accordionVariants> {
  items?: AccordionItemData[];
  multiple?: boolean;
  defaultExpanded?: Array<string | number>;
  onExpandedChange?: (expandedIds: Array<string | number>) => void;
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      items = [],
      children,
      multiple = false,
      defaultExpanded = [],
      variant = "bordered",
      className,
      onExpandedChange,
      ...props
    },
    ref
  ) => {
    const [expandedIds, setExpandedIds] = useState<Array<string | number>>(defaultExpanded);

    const toggleItem = (id: string | number) => {
      let nextExpanded: Array<string | number>;
      if (multiple) {
        nextExpanded = expandedIds.includes(id)
          ? expandedIds.filter((item) => item !== id)
          : [...expandedIds, id];
      } else {
        nextExpanded = expandedIds.includes(id) ? [] : [id];
      }
      setExpandedIds(nextExpanded);
      onExpandedChange?.(nextExpanded);
    };

    return (
      <div
        ref={ref}
        className={cn(accordionVariants({ variant }), className)}
        {...props}
      >
        {items.map((item) => {
          const isExpanded = expandedIds.includes(item.id);
          return (
            <AccordionRow
              key={item.id}
              item={item}
              isExpanded={isExpanded}
              onToggle={() => toggleItem(item.id)}
              variant={variant}
            />
          );
        })}
        {children}
      </div>
    );
  }
);
Accordion.displayName = "Accordion";

interface AccordionRowProps {
  item: AccordionItemData;
  isExpanded: boolean;
  onToggle: () => void;
  variant?: "bordered" | "separated" | "ghost" | null;
}

const AccordionRow: React.FC<AccordionRowProps> = ({
  item,
  isExpanded,
  onToggle,
  variant,
}) => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = contentRef.current;
    const icon = iconRef.current;
    if (!el) return;

    if (isExpanded) {
      gsap.to(el, {
        height: "auto",
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });
      if (icon) {
        gsap.to(icon, { rotation: 180, duration: 0.25, ease: "power2.out" });
      }
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.25,
        ease: "power2.inOut",
      });
      if (icon) {
        gsap.to(icon, { rotation: 0, duration: 0.25, ease: "power2.out" });
      }
    }
  }, [isExpanded]);

  const rowWrapperClass =
    variant === "separated"
      ? "border border-stone-200 rounded-2xl bg-white shadow-xs overflow-hidden dark:bg-stone-900 dark:border-stone-800"
      : "";

  return (
    <div className={cn("transition-colors", rowWrapperClass)}>
      <button
        type="button"
        disabled={item.disabled}
        onClick={onToggle}
        className={cn(
          "w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-stone-800 dark:text-stone-100 hover:bg-orange-50/50 dark:hover:bg-stone-800/60 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
        )}
      >
        <span className="text-sm sm:text-base group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">{item.title}</span>
        <span ref={iconRef} className="ml-2 text-stone-400 group-hover:text-orange-500 transition-transform">
          <ChevronDown size={18} />
        </span>
      </button>

      <div
        ref={contentRef}
        style={{ height: 0, opacity: 0 }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
          {item.content}
        </div>
      </div>
    </div>
  );
};
