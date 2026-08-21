import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/Tabs/Tabs";
import { Card } from "@/components/Card/Card";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/Input/Input";

const TabsPage = () => {
  const underlineUsageCode = `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/Tabs";

<Tabs defaultValue="account" variant="underline">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <p>Manage your account settings and preferences.</p>
  </TabsContent>
  <TabsContent value="security">
    <p>Configure two-factor authentication and passwords.</p>
  </TabsContent>
  <TabsContent value="billing">
    <p>View invoices and payment history.</p>
  </TabsContent>
</Tabs>`;

  const pillsUsageCode = `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/Tabs";

<Tabs defaultValue="overview" variant="pills">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="analytics">Analytics</TabsTrigger>
    <TabsTrigger value="reports">Reports</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">
    <p>Real-time analytics overview.</p>
  </TabsContent>
</Tabs>`;

  const propsData = [
    {
      prop: "defaultValue",
      type: "string",
      default: "-",
      description: "Initial active tab identifier",
    },
    {
      prop: "value",
      type: "string",
      default: "-",
      description: "Controlled active tab identifier value",
    },
    {
      prop: "onValueChange",
      type: "(value: string) => void",
      default: "-",
      description: "Callback invoked when selecting a new tab",
    },
    {
      prop: "variant",
      type: '"underline" | "pills" | "bordered"',
      default: '"underline"',
      description: "Visual design style for tabs bar",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Tabs
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Organize views into selectable panels with animated transitions and orange-peach indicator styles.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Underline Tabs
        </h2>
        <ComponentDemo code={underlineUsageCode}>
          <div className="w-full max-w-lg">
            <Tabs defaultValue="account" variant="underline">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
              </TabsList>
              <TabsContent value="account">
                <Card variant="light" size="sm" className="space-y-3">
                  <Input label="Display Name" defaultValue="Amit Swain" />
                  <Input label="Email Address" defaultValue="amit@example.com" />
                  <Button variant="primary" size="sm" hoverAnimation="bounce">
                    Save Changes
                  </Button>
                </Card>
              </TabsContent>
              <TabsContent value="security">
                <Card variant="light" size="sm" className="space-y-3">
                  <Input label="Current Password" type="password" />
                  <Input label="New Password" type="password" />
                  <Button variant="primary" size="sm">
                    Update Password
                  </Button>
                </Card>
              </TabsContent>
              <TabsContent value="billing">
                <Card variant="light" size="sm">
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mb-3">
                    Active Plan: <span className="font-bold text-stone-900 dark:text-stone-100">Enterprise Pro</span>
                  </p>
                  <Button variant="outline" size="sm">
                    Manage Invoices
                  </Button>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Pill Style Tabs
        </h2>
        <ComponentDemo code={pillsUsageCode}>
          <div className="w-full max-w-md">
            <Tabs defaultValue="overview" variant="pills">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <div className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300 shadow-xs">
                  Real-time overview of active components and user interactions.
                </div>
              </TabsContent>
              <TabsContent value="analytics">
                <div className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300 shadow-xs">
                  Traffic analytics and animation performance metrics.
                </div>
              </TabsContent>
              <TabsContent value="reports">
                <div className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300 shadow-xs">
                  Exportable monthly UI component usage reports.
                </div>
              </TabsContent>
            </Tabs>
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

export default TabsPage;
