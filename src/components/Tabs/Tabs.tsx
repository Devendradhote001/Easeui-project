import React, { createContext, useContext, useState, useRef, useEffect } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import gsap from "gsap";

type TabsVariant = "underline" | "pills" | "bordered";

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (value: string) => void;
  variant: TabsVariant;
}

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs subcomponents must be used within a <Tabs />");
  }
  return context;
};

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      defaultValue,
      value,
      onValueChange,
      variant = "underline",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [selectedTab, setSelectedTab] = useState(value || defaultValue);

    useEffect(() => {
      if (value !== undefined) {
        setSelectedTab(value);
      }
    }, [value]);

    const handleSelect = (tabValue: string) => {
      if (value === undefined) {
        setSelectedTab(tabValue);
      }
      onValueChange?.(tabValue);
    };

    return (
      <TabsContext.Provider
        value={{
          activeTab: value !== undefined ? value : selectedTab,
          setActiveTab: handleSelect,
          variant,
        }}
      >
        <div ref={ref} className={cn("w-full flex flex-col gap-4 text-left", className)} {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = "Tabs";

const tabsListVariants = cva("flex items-center gap-1", {
  variants: {
    variant: {
      underline: "border-b border-stone-200 dark:border-stone-800 gap-4 sm:gap-6",
      pills: "bg-stone-100 p-1 rounded-xl dark:bg-stone-800 inline-flex self-start border border-stone-200/50 dark:border-stone-700/50",
      bordered: "border border-stone-200 p-1 rounded-xl bg-white dark:bg-stone-900 dark:border-stone-800 inline-flex self-start",
    },
  },
  defaultVariants: {
    variant: "underline",
  },
});

export interface TabsListProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof tabsListVariants> {}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, ...props }, ref) => {
    const { variant } = useTabs();
    return (
      <div
        ref={ref}
        role="tablist"
        className={cn(tabsListVariants({ variant }), className)}
        {...props}
      />
    );
  }
);
TabsList.displayName = "TabsList";

export interface TabsTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, children, ...props }, ref) => {
    const { activeTab, setActiveTab, variant } = useTabs();
    const isActive = activeTab === value;

    const variantStyles = {
      underline: cn(
        "pb-2.5 text-sm font-medium transition-all relative cursor-pointer",
        isActive
          ? "text-orange-600 font-bold border-b-2 border-orange-500 -mb-[1px] dark:text-orange-400 dark:border-orange-400"
          : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-200"
      ),
      pills: cn(
        "px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer",
        isActive
          ? "bg-white text-orange-950 shadow-xs font-bold dark:bg-stone-900 dark:text-orange-300"
          : "text-stone-500 hover:text-stone-900 dark:hover:text-stone-300"
      ),
      bordered: cn(
        "px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer",
        isActive
          ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-xs shadow-orange-500/20"
          : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200"
      ),
    };

    return (
      <button
        ref={ref}
        role="tab"
        type="button"
        aria-selected={isActive}
        onClick={() => setActiveTab(value)}
        className={cn(variantStyles[variant], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
TabsTrigger.displayName = "TabsTrigger";

export interface TabsContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, children, ...props }, ref) => {
    const { activeTab } = useTabs();
    const contentRef = useRef<HTMLDivElement | null>(null);
    const isActive = activeTab === value;

    useEffect(() => {
      if (isActive && contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }
        );
      }
    }, [isActive]);

    if (!isActive) return null;

    return (
      <div
        ref={(node) => {
          contentRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        role="tabpanel"
        className={cn("w-full focus:outline-none", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
TabsContent.displayName = "TabsContent";
