import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Accordion } from "@/components/Accordion/Accordion";

const AccordionPage = () => {
  const faqItems = [
    {
      id: "1",
      title: "What is EaseUI?",
      content:
        "EaseUI is a modern React UI library built with TypeScript, Tailwind CSS, and GSAP animations to help you craft fluid, polished user interfaces quickly.",
    },
    {
      id: "2",
      title: "How do I install EaseUI in my project?",
      content:
        "You can install EaseUI via npm, yarn, or pnpm: npm install dev-ease-ui. Then import the CSS stylesheet in your root entry file.",
    },
    {
      id: "3",
      title: "Does it support Dark Mode?",
      content:
        "Yes, EaseUI comes with built-in dark mode support out of the box with CSS custom properties and the data-theme attribute.",
    },
  ];

  const basicUsageCode = `import { Accordion } from "@/components/Accordion";

const items = [
  {
    id: "1",
    title: "What is EaseUI?",
    content: "A modern React UI library with GSAP animations.",
  },
  {
    id: "2",
    title: "Is it customizable?",
    content: "Yes, fully styled with Tailwind CSS and class-variance-authority.",
  },
];

<Accordion items={items} defaultExpanded={["1"]} variant="bordered" />`;

  const multipleUsageCode = `import { Accordion } from "@/components/Accordion";

<Accordion items={items} multiple variant="separated" defaultExpanded={["1", "2"]} />`;

  const propsData = [
    {
      prop: "items",
      type: "AccordionItemData[]",
      default: "[]",
      description: "Array of items containing id, title, and content",
    },
    {
      prop: "multiple",
      type: "boolean",
      default: "false",
      description: "Allows multiple accordion panels to be expanded simultaneously",
    },
    {
      prop: "defaultExpanded",
      type: "Array<string | number>",
      default: "[]",
      description: "Array of item IDs that are expanded by default",
    },
    {
      prop: "variant",
      type: '"bordered" | "separated" | "ghost"',
      default: '"bordered"',
      description: "Visual container styling variant",
    },
    {
      prop: "onExpandedChange",
      type: "(expandedIds: Array<string | number>) => void",
      default: "-",
      description: "Callback triggered when expanded state changes",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Accordion
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Collapsible disclosure panels with smooth GSAP height transitions, chevron rotation, and orange-peach focus accents.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Bordered Accordion
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-xl">
            <Accordion items={faqItems} defaultExpanded={["1"]} variant="bordered" />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Separated Cards (Multi-Expand)
        </h2>
        <ComponentDemo code={multipleUsageCode}>
          <div className="w-full max-w-xl">
            <Accordion items={faqItems} multiple variant="separated" defaultExpanded={["1", "2"]} />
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

export default AccordionPage;
