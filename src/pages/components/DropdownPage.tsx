import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Dropdown } from "@/components/Dropdown/Dropdown";
import { Button } from "@/components/Button/Button";
import { Badge } from "@/components/Badge/Badge";
import {
  User,
  Settings,
  CreditCard,
  LogOut,
  ChevronDown,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const DropdownPage = () => {
  const [selectedAction, setSelectedAction] = useState<string>("Ready");

  const basicUsageCode = `import { useState } from "react";
import { Dropdown } from "@/components/Dropdown";
import { Button } from "@/components/Button";
import { User, Settings, CreditCard, LogOut, ChevronDown } from "lucide-react";

const [lastAction, setLastAction] = useState("Ready");

const menuItems = [
  { label: "Profile", icon: <User size={14} />, shortcut: "⇧⌘P", onClick: () => setLastAction("Profile Details Opened") },
  { label: "Billing", icon: <CreditCard size={14} />, shortcut: "⌘B", onClick: () => setLastAction("Billing Portal Opened") },
  { label: "Settings", icon: <Settings size={14} />, shortcut: "⌘S", onClick: () => setLastAction("Workspace Settings Configured") },
  "divider",
  { label: "Log out", icon: <LogOut size={14} />, danger: true, onClick: () => setLastAction("User Logged Out") },
];

<Dropdown
  trigger={
    <Button variant="primary" size="sm" className="flex items-center gap-1.5">
      <span>Account Menu</span>
      <ChevronDown size={14} />
    </Button>
  }
  items={menuItems}
/>`;

  const menuItems = [
    {
      label: "Profile",
      icon: <User size={14} />,
      shortcut: "⇧⌘P",
      onClick: () => setSelectedAction("Profile Details Opened"),
    },
    {
      label: "Billing",
      icon: <CreditCard size={14} />,
      shortcut: "⌘B",
      onClick: () => setSelectedAction("Billing Portal Opened"),
    },
    {
      label: "Settings",
      icon: <Settings size={14} />,
      shortcut: "⌘S",
      onClick: () => setSelectedAction("Workspace Settings Configured"),
    },
    "divider" as const,
    {
      label: "Log out",
      icon: <LogOut size={14} />,
      danger: true,
      onClick: () => setSelectedAction("User Logged Out"),
    },
  ];

  const quickActionItems = [
    {
      label: "New Project",
      icon: <Sparkles size={14} />,
      shortcut: "⌘N",
      onClick: () => setSelectedAction("New Project Created"),
    },
    {
      label: "Duplicate View",
      shortcut: "⌘D",
      onClick: () => setSelectedAction("View Duplicated"),
    },
    "divider" as const,
    {
      label: "Archive Project",
      danger: true,
      onClick: () => setSelectedAction("Project Archived"),
    },
  ];

  const propsData = [
    {
      prop: "trigger",
      type: "React.ReactNode",
      default: "-",
      description: "Interactive trigger element that toggles the dropdown open/close state",
    },
    {
      prop: "items",
      type: '(DropdownItem | "divider")[]',
      default: "[]",
      description: "Array of items with labels, icons, shortcuts, danger flags, and click callbacks",
    },
    {
      prop: "align",
      type: '"left" | "right"',
      default: '"left"',
      description: "Horizontal alignment orientation relative to the trigger",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Dropdown
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Floating action menus with GSAP entrance scaling, keyboard shortcuts, dividers, and click-outside dismissal.
        </p>
      </header>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
            Interactive Dynamic Menu
          </h2>

          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-500 dark:text-stone-400">Triggered:</span>
            <Badge variant="primary" size="sm" dot>
              {selectedAction}
            </Badge>
          </div>
        </div>

        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-col items-center gap-6 py-6 w-full min-h-[220px]">
            <div className="p-3 px-4 rounded-xl bg-orange-50/70 dark:bg-stone-800/60 border border-orange-200/60 dark:border-stone-700 flex items-center gap-2 text-xs text-stone-800 dark:text-stone-200 w-full max-w-md justify-center">
              <CheckCircle2 size={14} className="text-orange-600 dark:text-orange-400 shrink-0" />
              <span>Clicking any menu item updates state dynamically: <strong>{selectedAction}</strong></span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
              <Dropdown
                trigger={
                  <Button variant="primary" size="sm" className="flex items-center gap-1.5">
                    <span>Account Menu</span>
                    <ChevronDown size={14} />
                  </Button>
                }
                items={menuItems}
              />

              <Dropdown
                align="right"
                trigger={
                  <Button variant="outline" size="sm" className="flex items-center gap-1.5">
                    <span>Quick Actions</span>
                    <ChevronDown size={14} />
                  </Button>
                }
                items={quickActionItems}
              />
            </div>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          API Reference
        </h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default DropdownPage;
