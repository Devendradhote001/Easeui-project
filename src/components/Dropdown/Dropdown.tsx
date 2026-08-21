import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/libs/utils";
import gsap from "gsap";

export interface DropdownItem {
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export interface DropdownProps extends React.HTMLAttributes<HTMLDivElement> {
  trigger: React.ReactNode;
  items: (DropdownItem | "divider")[];
  align?: "left" | "right";
}

export const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  ({ trigger, items, align = "left", className, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node)
        ) {
          setIsOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
      if (isOpen && menuRef.current) {
        gsap.fromTo(
          menuRef.current,
          { opacity: 0, scale: 0.95, y: -4 },
          { opacity: 1, scale: 1, y: 0, duration: 0.18, ease: "power2.out" }
        );
      }
    }, [isOpen]);

    const handleItemClick = (item: DropdownItem) => {
      if (item.disabled) return;
      item.onClick?.();
      setIsOpen(false);
    };

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as any).current = node;
        }}
        className="relative inline-block text-left"
        {...props}
      >
        <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
          {trigger}
        </div>

        {isOpen && (
          <div
            ref={menuRef}
            className={cn(
              "absolute z-50 mt-2 min-w-[180px] rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-1.5 shadow-xl transition-all",
              align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left",
              className
            )}
          >
            {items.map((item, idx) => {
              if (item === "divider") {
                return (
                  <div
                    key={idx}
                    className="my-1 border-t border-stone-100 dark:border-stone-800"
                  />
                );
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={item.disabled}
                  onClick={() => handleItemClick(item)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                    item.disabled
                      ? "opacity-40 cursor-not-allowed text-stone-400"
                      : item.danger
                      ? "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50"
                      : "text-stone-800 dark:text-stone-200 hover:bg-orange-50 dark:hover:bg-stone-800 hover:text-orange-600 dark:hover:text-orange-400"
                  )}
                >
                  <div className="flex items-center gap-2">
                    {item.icon && <span className="shrink-0">{item.icon}</span>}
                    <span>{item.label}</span>
                  </div>
                  {item.shortcut && (
                    <span className="text-[10px] font-mono text-stone-400">
                      {item.shortcut}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);

Dropdown.displayName = "Dropdown";
