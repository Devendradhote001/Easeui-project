import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Badge } from "@/components/Badge/Badge";

const BadgePage = () => {
  const basicUsageCode = `import { Badge } from "@/components/Badge";

<Badge variant="primary">Primary</Badge>
<Badge variant="peach">Peach</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>`;

  const statusDotCode = `import { Badge } from "@/components/Badge";

<Badge variant="primary" dot pulse size="lg">Live Release</Badge>
<Badge variant="success" dot pulse size="lg">Healthy</Badge>
<Badge variant="warning" dot size="lg">Pending</Badge>
<Badge variant="destructive" dot pulse size="lg">Alert Triggered</Badge>`;

  const propsData = [
    {
      prop: "variant",
      type: '"default" | "primary" | "secondary" | "peach" | "success" | "warning" | "destructive" | "outline"',
      default: '"default"',
      description: "Visual style variant and color theme of the badge",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Size preset of the badge",
    },
    {
      prop: "rounded",
      type: '"default" | "pill"',
      default: '"pill"',
      description: "Border radius style (rounded rectangle vs pill)",
    },
    {
      prop: "dot",
      type: "boolean",
      default: "false",
      description: "Renders a status indicator dot",
    },
    {
      prop: "pulse",
      type: "boolean",
      default: "false",
      description: "Adds a pulsing radar animation to the status dot",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Badge
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Status indicators, pill tags, and counts with pulsing radar animations and orange-peach color presets.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Color Variants
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="peach">Peach</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Status Dots & Radar Pulse
        </h2>
        <ComponentDemo code={statusDotCode}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Badge variant="primary" dot pulse size="lg">
              Live Release
            </Badge>
            <Badge variant="success" dot pulse size="lg">
              Healthy
            </Badge>
            <Badge variant="warning" dot size="lg">
              Review Pending
            </Badge>
            <Badge variant="destructive" dot pulse size="lg">
              Alert Triggered
            </Badge>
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

export default BadgePage;
