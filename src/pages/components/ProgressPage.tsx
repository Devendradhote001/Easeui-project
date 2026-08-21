import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Progress, CircularProgress } from "@/components/Progress/Progress";
import { Button } from "@/components/Button/Button";

const ProgressPage = () => {
  const [progressVal, setProgressVal] = useState(72);

  const basicUsageCode = `import { Progress, CircularProgress } from "@/components/Progress";

<Progress value={72} max={100} label="Storage Used" showValue variant="primary" size="md" />
<Progress value={85} max={100} label="Tasks Completed" showValue variant="success" size="lg" />
<Progress value={45} max={100} variant="peach" size="sm" />
<Progress indeterminate variant="primary" label="Syncing Assets..." />

<CircularProgress value={72} size={72} variant="primary" />
<CircularProgress value={90} size={72} variant="success" />`;

  const propsData = [
    {
      prop: "value",
      type: "number",
      default: "0",
      description: "Current progression value completed",
    },
    {
      prop: "max",
      type: "number",
      default: "100",
      description: "Maximum progression value threshold",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg" | "xl"',
      default: '"md"',
      description: "Track thickness scale preset",
    },
    {
      prop: "variant",
      type: '"primary" | "peach" | "success" | "info" | "destructive"',
      default: '"primary"',
      description: "Vibrant gradient color styling preset for the progress bar",
    },
    {
      prop: "label",
      type: "string",
      default: "-",
      description: "Header text rendered above the progress track",
    },
    {
      prop: "showValue",
      type: "boolean",
      default: "false",
      description: "Displays calculated percentage number on the top right",
    },
    {
      prop: "indeterminate",
      type: "boolean",
      default: "false",
      description: "Activates continuous loading pulse animation",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Progress
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Linear and circular animated progress indicators with hardware-accelerated transitions and orange-peach themes.
        </p>
      </header>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100 whitespace-nowrap">
            Interactive Linear Progression
          </h2>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setProgressVal((prev) => Math.max(prev - 10, 0))}
            >
              -10%
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setProgressVal((prev) => Math.min(prev + 10, 100))}
            >
              +10%
            </Button>
          </div>
        </div>

        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-md space-y-6 py-4">
            <Progress
              value={progressVal}
              max={100}
              label="Cloud Storage Capacity"
              showValue
              variant="primary"
              size="md"
            />
            <Progress
              value={85}
              max={100}
              label="Build Verification Pipeline"
              showValue
              variant="success"
              size="lg"
            />
            <Progress
              value={40}
              max={100}
              label="Bandwidth Allocation"
              showValue
              variant="peach"
              size="sm"
            />
            <Progress
              value={progressVal}
              max={100}
              variant="primary"
              size="xl"
            />
            <div className="space-y-1.5 pt-2">
              <Progress indeterminate variant="primary" label="Live Sync in Progress..." />
            </div>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Circular Progress Gauges
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-wrap items-center justify-center gap-8 py-6">
            <div className="flex flex-col items-center gap-2">
              <CircularProgress value={progressVal} size={80} variant="primary" />
              <span className="text-xs font-bold text-stone-700 dark:text-stone-300">Primary</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <CircularProgress value={92} size={80} variant="success" />
              <span className="text-xs font-bold text-stone-700 dark:text-stone-300">Success</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <CircularProgress value={45} size={80} variant="peach" />
              <span className="text-xs font-bold text-stone-700 dark:text-stone-300">Peach</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <CircularProgress value={25} size={80} variant="destructive" />
              <span className="text-xs font-bold text-stone-700 dark:text-stone-300">Critical</span>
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

export default ProgressPage;
