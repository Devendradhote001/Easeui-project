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
    <div
      className="overflow-hidden rounded-lg shadow-sm border"
      style={{ borderColor: "var(--color-border)" }}
    >
      <table className="w-full">
        <thead>
          <tr style={{ borderBottom: "1px solid var(--color-border)", backgroundColor: "var(--color-surface-subtle)" }}>
            <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: "var(--color-text)" }}>Prop</th>
            <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: "var(--color-text)" }}>Type</th>
            <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: "var(--color-text)" }}>Default</th>
            <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: "var(--color-text)" }}>Description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className="transition-colors"
              style={{ borderBottom: "1px solid var(--color-border)", backgroundColor: "var(--color-bg)" }}
            >
              <td className="px-4 py-3 text-sm font-mono text-blue-500">
                {row.prop}
              </td>
              <td className="px-4 py-3 text-sm font-mono" style={{ color: "var(--color-text-subtle)" }}>
                {row.type}
              </td>
              <td className="px-4 py-3 text-sm font-mono" style={{ color: "var(--color-text-subtle)" }}>
                {row.default}
              </td>
              <td className="px-4 py-3 text-sm" style={{ color: "var(--color-text)" }}>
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
