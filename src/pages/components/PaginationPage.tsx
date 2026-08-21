import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Pagination } from "@/components/Pagination/Pagination";
import { Card } from "@/components/Card/Card";

const PaginationPage = () => {
  const [currentPage, setCurrentPage] = useState(3);
  const [secondaryPage, setSecondaryPage] = useState(1);

  const basicUsageCode = `import { useState } from "react";
import { Pagination } from "@/components/Pagination";

const [page, setPage] = useState(1);

<Pagination
  currentPage={page}
  totalPages={10}
  onPageChange={setPage}
  siblingCount={1}
/>`;

  const propsData = [
    {
      prop: "currentPage",
      type: "number",
      default: "1",
      description: "Active selected page number",
    },
    {
      prop: "totalPages",
      type: "number",
      default: "-",
      description: "Total number of available pages",
    },
    {
      prop: "onPageChange",
      type: "(page: number) => void",
      default: "-",
      description: "Callback triggered when a user clicks any page number or navigation arrow",
    },
    {
      prop: "siblingCount",
      type: "number",
      default: "1",
      description: "Number of page buttons displayed on either side of the active page",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Pagination
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Numbered pagination controls with ellipsis overflow, previous/next controls, and active gradient highlights.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Interactive Pagination
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-col items-center gap-6 py-6 w-full">
            <Card variant="light" size="sm" className="w-full max-w-md text-center py-4">
              <span className="text-xs text-stone-500 dark:text-stone-400">Current View</span>
              <h4 className="text-lg font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                Showing Page {currentPage} of 12 Records
              </h4>
            </Card>

            <Pagination
              currentPage={currentPage}
              totalPages={12}
              onPageChange={setCurrentPage}
              siblingCount={1}
            />

            <hr className="w-full border-stone-200 dark:border-stone-800" />

            <div className="space-y-2 text-center">
              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                Compact 5-Page Set
              </span>
              <Pagination
                currentPage={secondaryPage}
                totalPages={5}
                onPageChange={setSecondaryPage}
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

export default PaginationPage;
