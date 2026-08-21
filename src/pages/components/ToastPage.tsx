import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Toast } from "@/components/Toast/Toast";
import { Button } from "@/components/Button/Button";

interface ActiveToast {
  id: number;
  title: string;
  description: string;
  variant: "peach" | "success" | "error" | "warning" | "info";
}

const ToastPage = () => {
  const [toasts, setToasts] = useState<ActiveToast[]>([]);

  const addToast = (variant: ActiveToast["variant"], title: string, description: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, description, variant }]);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const basicUsageCode = `import { Toast } from "@/components/Toast";
import { Button } from "@/components/Button";

<Toast
  variant="peach"
  title="Profile Saved"
  description="Your account details for Amit Swain have been updated."
  duration={4000}
/>`;

  const propsData = [
    {
      prop: "title",
      type: "string",
      default: "-",
      description: "Primary headline text of the toast message",
    },
    {
      prop: "description",
      type: "string",
      default: "-",
      description: "Detailed explanatory subtitle text",
    },
    {
      prop: "variant",
      type: '"peach" | "success" | "error" | "warning" | "info"',
      default: '"peach"',
      description: "Visual status style and icon color",
    },
    {
      prop: "duration",
      type: "number",
      default: "4000",
      description: "Auto-dismiss timer in milliseconds (0 to disable)",
    },
    {
      prop: "onClose",
      type: "() => void",
      default: "-",
      description: "Callback invoked when toast is closed or expires",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Toast
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Temporary floating feedback notifications with auto-dismiss timers, action triggers, and GSAP slide animations.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Interactive Toast Triggers
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-col items-center gap-6 py-6 w-full">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="primary"
                size="sm"
                onClick={() => addToast("peach", "Changes Published", "EaseUI components are live in your project.")}
              >
                Trigger Peach Toast
              </Button>
              <Button
                variant="ok"
                size="sm"
                onClick={() => addToast("success", "Build Succeeded", "All TypeScript types generated successfully.")}
              >
                Trigger Success Toast
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => addToast("error", "Deployment Error", "Check your network or auth tokens.")}
              >
                Trigger Error Toast
              </Button>
            </div>

            <div className="w-full max-w-sm space-y-3">
              <Toast
                variant="peach"
                title="Account Synced"
                description="Profile data for Amit Swain (amit@example.com) is up to date."
                duration={0}
              />
            </div>
          </div>
        </ComponentDemo>
      </section>

      {toasts.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
          {toasts.map((t) => (
            <Toast
              key={t.id}
              variant={t.variant}
              title={t.title}
              description={t.description}
              duration={4000}
              onClose={() => removeToast(t.id)}
            />
          ))}
        </div>
      )}

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          API Reference
        </h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default ToastPage;
