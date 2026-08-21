import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Sheet } from "@/components/Sheet/Sheet";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/Input/Input";
import { Textarea } from "@/components/Input/Textarea";

const SheetPage = () => {
  const [rightOpen, setRightOpen] = useState(false);
  const [leftOpen, setLeftOpen] = useState(false);
  const [bottomOpen, setBottomOpen] = useState(false);

  const basicUsageCode = `import { useState } from "react";
import { Sheet } from "@/components/Sheet";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open Drawer</Button>

<Sheet
  open={open}
  onClose={() => setOpen(false)}
  position="right"
  title="Edit Profile"
  description="Make changes to your profile info here."
  footer={
    <div className="flex justify-end gap-2">
      <Button variant="outline" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="primary" size="sm" onClick={() => setOpen(false)}>Save</Button>
    </div>
  }
>
  <div className="space-y-4">
    <Input label="Name" defaultValue="Amit Swain" />
    <Input label="Email" defaultValue="amit@example.com" />
  </div>
</Sheet>`;

  const propsData = [
    {
      prop: "open",
      type: "boolean",
      default: "false",
      description: "Controls the open / closed visibility state of the drawer sheet",
    },
    {
      prop: "onClose",
      type: "() => void",
      default: "-",
      description: "Callback triggered when user clicks backdrop or close button",
    },
    {
      prop: "position",
      type: '"left" | "right" | "top" | "bottom"',
      default: '"right"',
      description: "Slide-in direction orientation",
    },
    {
      prop: "title",
      type: "string",
      default: "-",
      description: "Drawer header title text",
    },
    {
      prop: "description",
      type: "string",
      default: "-",
      description: "Drawer header subtitle explanatory text",
    },
    {
      prop: "footer",
      type: "React.ReactNode",
      default: "-",
      description: "Bottom action bar container with divider",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Sheet
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Sliding off-canvas drawer panels for navigation menus, multi-field forms, and side context inspectors.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Drawer Positions
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-wrap items-center justify-center gap-4 py-8">
            <Button variant="primary" size="sm" onClick={() => setRightOpen(true)}>
              Right Side Sheet
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setLeftOpen(true)}>
              Left Side Sheet
            </Button>
            <Button variant="outline" size="sm" onClick={() => setBottomOpen(true)}>
              Bottom Sheet
            </Button>
          </div>
        </ComponentDemo>
      </section>

      <Sheet
        open={rightOpen}
        onClose={() => setRightOpen(false)}
        position="right"
        title="Edit Profile"
        description="Update your user account settings."
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setRightOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={() => setRightOpen(false)}>
              Save Changes
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input label="Full Name" defaultValue="Amit Swain" />
          <Input label="Email Address" defaultValue="amit@example.com" />
          <Textarea label="Biography" placeholder="Tell us about your developer workflow..." rows={3} />
        </div>
      </Sheet>

      <Sheet
        open={leftOpen}
        onClose={() => setLeftOpen(false)}
        position="left"
        title="Navigation Menu"
        description="Jump across your workspace collections."
      >
        <div className="space-y-2">
          {["Dashboard", "Component Library", "Documentation", "API Keys", "Billing"].map((item) => (
            <div
              key={item}
              className="p-3 rounded-xl hover:bg-orange-50 dark:hover:bg-stone-800 text-sm font-semibold text-stone-800 dark:text-stone-200 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      </Sheet>

      <Sheet
        open={bottomOpen}
        onClose={() => setBottomOpen(false)}
        position="bottom"
        title="Quick Actions"
        description="Select an operation to run on selected items."
      >
        <div className="flex flex-wrap gap-3 py-2">
          <Button variant="primary" size="sm" onClick={() => setBottomOpen(false)}>
            Export Dataset
          </Button>
          <Button variant="outline" size="sm" onClick={() => setBottomOpen(false)}>
            Duplicate
          </Button>
          <Button variant="destructive" size="sm" onClick={() => setBottomOpen(false)}>
            Delete
          </Button>
        </div>
      </Sheet>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          API Reference
        </h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default SheetPage;
