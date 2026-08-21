interface PropsTableProps {
  data: {
    prop: string;
    type: string;
    default: string;
    description: string;
  }[];
}

const PropsTable = ({ data }: PropsTableProps) => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs bg-white dark:bg-stone-900">
      <table className="w-full text-left border-collapse min-w-[520px]">
        <thead>
          <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-950/70">
            <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Prop
            </th>
            <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Type
            </th>
            <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Default
            </th>
            <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100">
              Description
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
          {data.map((row, i) => (
            <tr
              key={i}
              className="hover:bg-orange-50/40 dark:hover:bg-stone-800/50 transition-colors"
            >
              <td className="px-4 py-3 text-xs md:text-sm font-mono font-bold text-orange-700 dark:text-orange-400">
                {row.prop}
              </td>
              <td className="px-4 py-3 text-xs md:text-sm font-mono text-stone-800 dark:text-stone-200 font-medium">
                {row.type}
              </td>
              <td className="px-4 py-3 text-xs md:text-sm font-mono text-stone-600 dark:text-stone-400">
                {row.default}
              </td>
              <td className="px-4 py-3 text-xs md:text-sm text-stone-800 dark:text-stone-200 leading-relaxed font-normal">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PropsTable;
