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
    <div className="border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden shadow-xs bg-white dark:bg-stone-900 transition-colors">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-stone-200 dark:border-stone-800 bg-stone-100/60 dark:bg-stone-950/70">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-800 dark:text-stone-200">
          Preview
        </span>
        <button
          onClick={() => setIsCodeVisible(!isCodeVisible)}
          className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-stone-200/70 dark:bg-stone-800 hover:bg-orange-100 dark:hover:bg-orange-950/60 text-stone-800 dark:text-stone-200 hover:text-orange-700 dark:hover:text-orange-400 rounded-xl transition-colors cursor-pointer"
        >
          <Code size={14} />
          <span>{isCodeVisible ? "Hide Code" : "View Code"}</span>
        </button>
      </div>

      <div className="py-12 md:py-16 px-4 sm:px-8 flex items-center justify-center min-h-[180px] bg-gradient-to-b from-stone-50/70 to-white dark:from-stone-950/50 dark:to-stone-900">
        {children}
      </div>

      {isCodeVisible && (
        <div className="border-t border-stone-200 dark:border-stone-800">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  );
};

export default ComponentDemo;
