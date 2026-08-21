import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Alert } from "@/components/Alert/Alert";

const AlertPage = () => {
  const basicUsageCode = `import { Alert } from "@/components/Alert";

<Alert
  variant="peach"
  title="New EaseUI v1.0.6 Release"
  description="All components are optimized with GSAP motion and high-contrast dual theme support."
  closable
/>

<Alert
  variant="success"
  title="Deployment Successful"
  description="Your bundle has been pushed and verified across modern CDNs."
/>

<Alert
  variant="warning"
  title="Network Latency Detected"
  description="Falling back to cached edge nodes."
/>

<Alert
  variant="destructive"
  title="Authentication Failed"
  description="Please check your API key credentials."
/>`;

  const propsData = [
    {
      prop: "variant",
      type: '"peach" | "info" | "success" | "warning" | "destructive"',
      default: '"peach"',
      description: "Visual semantic style and status colors",
    },
    {
      prop: "title",
      type: "string",
      default: "-",
      description: "Bold header title text",
    },
    {
      prop: "description",
      type: "string",
      default: "-",
      description: "Detailed body message text",
    },
    {
      prop: "icon",
      type: "React.ReactNode",
      default: "-",
      description: "Custom leading icon component",
    },
    {
      prop: "closable",
      type: "boolean",
      default: "false",
      description: "Shows close dismiss button",
    },
    {
      prop: "onClose",
      type: "() => void",
      default: "-",
      description: "Callback fired when close button is clicked",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Alert
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Contextual notification banners and callouts for communicating status, warnings, and announcements.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Semantic Status Banners
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-lg space-y-3.5 py-4">
            <Alert
              variant="peach"
              title="EaseUI v1.0.6 Release"
              description="All components are optimized with GSAP motion and high-contrast dual theme support."
              closable
            />
            <Alert
              variant="success"
              title="Deployment Successful"
              description="Your bundle has been pushed and verified across modern CDNs."
              closable
            />
            <Alert
              variant="warning"
              title="Network Latency Detected"
              description="Falling back to cached edge nodes."
            />
            <Alert
              variant="destructive"
              title="Authentication Failed"
              description="Please check your API key credentials."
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

export default AlertPage;
