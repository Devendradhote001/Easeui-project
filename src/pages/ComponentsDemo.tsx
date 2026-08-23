import { useState } from "react";
import { Code } from "lucide-react";
import CodeBlock from "@/components/Personal/CodeBlock";

interface ComponentDemoProps {
  children?: React.ReactNode;
  code: string;
  showCode?: boolean;
}

const ComponentDemo = ({ children, code }: ComponentDemoProps) => {
  const [isCodeVisible, setIsCodeVisible] = useState(false);

  return (
    <div
      className="rounded-lg overflow-hidden shadow-sm"
      style={{
        border: "1px solid var(--border-color)",
        background: "var(--demo-bg)",
      }}
    >
      {/* Header bar */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{
          borderBottom: "1px solid var(--border-color)",
          background: "var(--demo-bar-bg)",
        }}
      >
        <span
          className="text-sm font-medium"
          style={{ color: "var(--text-color)" }}
        >
          Preview
        </span>
        <button
          onClick={() => setIsCodeVisible(!isCodeVisible)}
          className="flex items-center gap-1 px-3 py-1 text-sm rounded transition-colors"
          style={{
            background: "var(--demo-btn-bg)",
            color: "var(--text-color)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--demo-btn-hover)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "var(--demo-btn-bg)")
          }
        >
          <Code size={14} />
          {isCodeVisible ? "Hide Code" : "View Code"}
        </button>
      </div>

      {/* Live preview */}
      <div className="py-20 px-4 flex items-center justify-center">
        {children}
      </div>

      {/* Code block */}
      {isCodeVisible && (
        <div style={{ borderTop: "1px solid var(--border-color)" }}>
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  );
};

export default ComponentDemo;
