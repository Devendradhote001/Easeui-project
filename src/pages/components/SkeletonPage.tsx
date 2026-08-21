import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Skeleton } from "@/components/Skeleton/Skeleton";

const SkeletonPage = () => {
  const basicUsageCode = `import { Skeleton } from "@/components/Skeleton";

<div className="flex items-center gap-4">
  <Skeleton variant="circle" className="h-12 w-12" />
  <div className="space-y-2 flex-1">
    <Skeleton variant="text" className="w-3/4" />
    <Skeleton variant="text" className="w-1/2" />
  </div>
</div>

<div className="space-y-3">
  <Skeleton className="h-40 w-full" />
  <Skeleton variant="text" className="w-5/6" />
  <Skeleton variant="text" className="w-2/3" />
</div>`;

  const propsData = [
    {
      prop: "variant",
      type: '"rectangle" | "circle" | "text"',
      default: '"rectangle"',
      description: "Shape geometry preset for placeholder rendering",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Custom Tailwind CSS dimensions and border radius",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Skeleton
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Shimmering placeholder elements used to preview loading states for cards, profiles, and media.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Profile & Card Skeletons
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-sm space-y-6 py-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
              <Skeleton variant="circle" className="h-12 w-12 shrink-0" />
              <div className="space-y-2 flex-1">
                <Skeleton variant="text" className="h-4 w-3/4" />
                <Skeleton variant="text" className="h-3 w-1/2" />
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 space-y-3">
              <Skeleton className="h-36 w-full rounded-xl" />
              <Skeleton variant="text" className="h-4 w-5/6" />
              <Skeleton variant="text" className="h-3 w-1/2" />
              <div className="flex justify-between pt-2">
                <Skeleton className="h-8 w-24 rounded-lg" />
                <Skeleton className="h-8 w-20 rounded-lg" />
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

export default SkeletonPage;
