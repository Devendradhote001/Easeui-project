import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Switch } from "@/components/Switch/Switch";

const SwitchPage = () => {
  const [notifications, setNotifications] = useState(true);
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [darkModeToggle, setDarkModeToggle] = useState(true);

  const basicUsageCode = `import { Switch } from "@/components/Switch";

<Switch defaultChecked variant="primary" size="md" />
<Switch defaultChecked variant="dark" size="md" />
<Switch defaultChecked variant="light" size="md" />
<Switch defaultChecked variant="success" size="md" />
<Switch disabled defaultChecked size="md" />`;

  const withLabelsCode = `import { Switch } from "@/components/Switch";

<Switch
  label="Push Notifications"
  description="Receive alerts and updates directly on your device."
  checked={notifications}
  onCheckedChange={setNotifications}
  variant="primary"
/>

<Switch
  label="Airplane Mode"
  description="Disable all wireless connections."
  checked={airplaneMode}
  onCheckedChange={setAirplaneMode}
  variant="dark"
/>`;

  const propsData = [
    {
      prop: "checked",
      type: "boolean",
      default: "false",
      description: "Controlled checked state of the toggle switch",
    },
    {
      prop: "defaultChecked",
      type: "boolean",
      default: "false",
      description: "Default state when rendered uncontrolled",
    },
    {
      prop: "onCheckedChange",
      type: "(checked: boolean) => void",
      default: "-",
      description: "Callback function triggered when state is toggled",
    },
    {
      prop: "variant",
      type: '"primary" | "dark" | "light" | "success"',
      default: '"primary"',
      description: "Track active background color style (orange-peach gradient, dark, light, success)",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Physical dimensions of the switch track and thumb",
    },
    {
      prop: "label",
      type: "string",
      default: "-",
      description: "Optional primary label text rendered beside the switch",
    },
    {
      prop: "description",
      type: "string",
      default: "-",
      description: "Optional secondary helper text rendered under the label",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables interaction and dims opacity",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Switch
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          A control that allows users to toggle settings between checked and unchecked states with GSAP thumb sliding.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Variants & Sizes
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-wrap items-center justify-center gap-6 py-4">
            <Switch size="sm" defaultChecked variant="primary" />
            <Switch size="md" defaultChecked variant="primary" />
            <Switch size="lg" defaultChecked variant="dark" />
            <Switch size="md" defaultChecked variant="light" />
            <Switch size="md" defaultChecked variant="success" />
            <Switch size="md" disabled defaultChecked />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          With Labels & Descriptions
        </h2>
        <ComponentDemo code={withLabelsCode}>
          <div className="w-full max-w-md bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-4">
            <Switch
              label="Push Notifications"
              description="Receive instant alerts for incoming updates."
              checked={notifications}
              onCheckedChange={setNotifications}
              variant="primary"
            />
            <hr className="border-stone-100 dark:border-stone-800" />
            <Switch
              label="Airplane Mode"
              description="Disconnect all network connections instantly."
              checked={airplaneMode}
              onCheckedChange={setAirplaneMode}
              variant="dark"
            />
            <hr className="border-stone-100 dark:border-stone-800" />
            <Switch
              label="Dark Surface Theme"
              description="Apply deep contrast zinc surface mode."
              checked={darkModeToggle}
              onCheckedChange={setDarkModeToggle}
              variant="dark"
            />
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

export default SwitchPage;
