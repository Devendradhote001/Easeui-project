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
      className="overflow-hidden rounded-lg shadow-sm"
      style={{ border: "1px solid var(--border-color)" }}
    >
      <table className="w-full">
        <thead>
          <tr style={{ background: "var(--surface-color)" }}>
            <th
              className="px-4 py-3 text-left text-sm font-semibold"
              style={{ color: "var(--text-color)" }}
            >
              Prop
            </th>
            <th
              className="px-4 py-3 text-left text-sm font-semibold"
              style={{ color: "var(--text-color)" }}
            >
              Type
            </th>
            <th
              className="px-4 py-3 text-left text-sm font-semibold"
              style={{ color: "var(--text-color)" }}
            >
              Default
            </th>
            <th
              className="px-4 py-3 text-left text-sm font-semibold"
              style={{ color: "var(--text-color)" }}
            >
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className="transition-colors"
              style={{
                borderTop: "1px solid var(--border-color)",
                background: "transparent",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--surface-hover)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              <td className="px-4 py-3 text-sm font-mono text-blue-500">
                {row.prop}
              </td>
              <td
                className="px-4 py-3 text-sm font-mono"
                style={{ color: "var(--text-muted)" }}
              >
                {row.type}
              </td>
              <td
                className="px-4 py-3 text-sm font-mono"
                style={{ color: "var(--text-muted)" }}
              >
                {row.default}
              </td>
              <td
                className="px-4 py-3 text-sm"
                style={{ color: "var(--text-color)" }}
              >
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
