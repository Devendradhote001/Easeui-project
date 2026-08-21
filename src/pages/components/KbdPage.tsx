import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Kbd } from "@/components/Kbd/Kbd";
import { Search } from "lucide-react";

const KbdPage = () => {
  const basicUsageCode = `import { Kbd } from "@/components/Kbd";

<Kbd>⌘K</Kbd>
<Kbd variant="peach">Ctrl + Shift + P</Kbd>
<Kbd variant="dark">Enter ↵</Kbd>
<Kbd keys={["⌘", "Shift", "C"]} />`;

  const propsData = [
    {
      prop: "keys",
      type: "string[]",
      default: "-",
      description: "Array of key strings rendered sequentially with standard spacing",
    },
    {
      prop: "variant",
      type: '"default" | "peach" | "dark" | "outline"',
      default: '"default"',
      description: "Visual surface style preset of the keyboard badge",
    },
    {
      prop: "size",
      type: '"xs" | "sm" | "md" | "lg"',
      default: '"sm"',
      description: "Font size and height scale of the key badge",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Kbd (Keyboard Key)
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Keyboard key indicators for hotkeys, navigation shortcuts, and command palettes.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Variants & Sizes
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-col items-center gap-8 py-6 w-full">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Kbd size="xs">Esc</Kbd>
              <Kbd size="sm">⌘K</Kbd>
              <Kbd size="md" variant="peach">
                Shift + Tab
              </Kbd>
              <Kbd size="lg" variant="dark">
                Enter ↵
              </Kbd>
            </div>

            <div className="flex flex-col gap-3 w-full max-w-sm">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-stone-800 dark:text-stone-200">
                  <Search size={14} className="text-orange-500" />
                  <span>Quick Search Palette</span>
                </div>
                <Kbd size="xs">⌘K</Kbd>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-stone-800 dark:text-stone-200">
                  <span>Open Component Settings</span>
                </div>
                <Kbd keys={["⌘", "Shift", "S"]} size="xs" variant="peach" />
              </div>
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

export default KbdPage;
