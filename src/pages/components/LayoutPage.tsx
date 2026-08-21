import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Container, Grid, Flex, Stack, Section } from "@/components/Layout/Layout";
import { Card } from "@/components/Card/Card";
import { ChevronRight, Shield, User, CreditCard } from "lucide-react";

const LayoutPage = () => {
  const gridUsageCode = `import { Grid } from "@/components/Layout";

<Grid cols={3} gap="md">
  <div className="bg-orange-100 p-4 rounded-xl text-center">Column 1</div>
  <div className="bg-orange-100 p-4 rounded-xl text-center">Column 2</div>
  <div className="bg-orange-100 p-4 rounded-xl text-center">Column 3</div>
</Grid>`;

  const flexUsageCode = `import { Flex } from "@/components/Layout";

<Flex justify="between" align="center" gap="md" className="p-4 bg-white rounded-xl border border-stone-200">
  <span>Left item</span>
  <span>Center item</span>
  <span>Right item</span>
</Flex>`;

  const stackUsageCode = `import { Stack } from "@/components/Layout";
import { User, Shield, CreditCard, ChevronRight } from "lucide-react";

<Stack direction="vertical" spacing="sm" divider>
  <div className="p-2.5 flex justify-between items-center hover:bg-orange-50/60 rounded-xl transition-all cursor-pointer">
    <div className="flex items-center gap-3">
      <User size={16} className="text-orange-500" />
      <span>Account Preferences</span>
    </div>
    <ChevronRight size={16} />
  </div>
</Stack>`;

  const sectionUsageCode = `import { Section, Container } from "@/components/Layout";

<Section variant="muted" padding="sm" className="rounded-2xl">
  <Container size="md" className="text-center">
    <p>Fluid responsive container inside Section</p>
  </Container>
</Section>`;

  const propsData = [
    {
      prop: "Container.size",
      type: '"sm" | "md" | "lg" | "xl" | "2xl" | "full"',
      default: '"xl"',
      description: "Constrains maximum screen width and centers content with fluid padding",
    },
    {
      prop: "Grid.cols",
      type: "1 | 2 | 3 | 4 | 5 | 6 | 12",
      default: "3",
      description: "Responsive grid column structure across breakpoints",
    },
    {
      prop: "Grid.gap",
      type: '"none" | "sm" | "md" | "lg" | "xl"',
      default: '"md"',
      description: "Grid gap spacing preset between columns and rows",
    },
    {
      prop: "Flex.direction",
      type: '"row" | "col" | "row-reverse" | "col-reverse"',
      default: '"row"',
      description: "Flexbox layout direction",
    },
    {
      prop: "Flex.justify",
      type: '"start" | "center" | "end" | "between" | "around" | "evenly"',
      default: '"start"',
      description: "Main-axis item justification",
    },
    {
      prop: "Flex.align",
      type: '"start" | "center" | "end" | "stretch" | "baseline"',
      default: '"center"',
      description: "Cross-axis item alignment",
    },
    {
      prop: "Stack.divider",
      type: "boolean",
      default: "false",
      description: "Renders decorative horizontal/vertical dividers between children",
    },
    {
      prop: "Section.variant",
      type: '"default" | "muted" | "dark" | "primary"',
      default: '"default"',
      description: "Background styling for section wrappers",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Layout Primitives
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Responsive layout building blocks including Container, Grid, Flex, Stack, and Section.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Responsive Grid
        </h2>
        <ComponentDemo code={gridUsageCode}>
          <div className="w-full max-w-2xl">
            <Grid cols={3} gap="md">
              <Card variant="light" size="sm" className="text-center font-semibold">
                Column 1
              </Card>
              <Card variant="peach" size="sm" className="text-center font-semibold">
                Column 2
              </Card>
              <Card variant="light" size="sm" className="text-center font-semibold">
                Column 3
              </Card>
            </Grid>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Flexbox Alignment
        </h2>
        <ComponentDemo code={flexUsageCode}>
          <div className="w-full max-w-2xl">
            <Flex
              justify="between"
              align="center"
              gap="md"
              className="p-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs"
            >
              <div className="px-3 py-1 bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-300 rounded-xl text-xs font-bold">
                EaseUI
              </div>
              <div className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">Flex Navigation Items</div>
              <div className="px-3 py-1 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-xl text-xs font-medium">
                Profile
              </div>
            </Flex>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Stack with Dividers
        </h2>
        <ComponentDemo code={stackUsageCode}>
          <div className="w-full max-w-md bg-white dark:bg-stone-900 p-4 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs">
            <Stack direction="vertical" spacing="sm" divider>
              <div className="p-2.5 flex justify-between items-center text-xs sm:text-sm rounded-xl hover:bg-orange-50 dark:hover:bg-stone-800 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400">
                    <User size={15} />
                  </div>
                  <span className="font-semibold text-stone-800 dark:text-stone-200 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    Account Preferences
                  </span>
                </div>
                <ChevronRight size={15} className="text-stone-400 group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all" />
              </div>

              <div className="p-2.5 flex justify-between items-center text-xs sm:text-sm rounded-xl hover:bg-orange-50 dark:hover:bg-stone-800 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400">
                    <Shield size={15} />
                  </div>
                  <span className="font-semibold text-stone-800 dark:text-stone-200 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    Security & Passwords
                  </span>
                </div>
                <ChevronRight size={15} className="text-stone-400 group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all" />
              </div>

              <div className="p-2.5 flex justify-between items-center text-xs sm:text-sm rounded-xl hover:bg-orange-50 dark:hover:bg-stone-800 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400">
                    <CreditCard size={15} />
                  </div>
                  <span className="font-semibold text-stone-800 dark:text-stone-200 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    Billing & Subscription
                  </span>
                </div>
                <ChevronRight size={15} className="text-stone-400 group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all" />
              </div>
            </Stack>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Section & Container
        </h2>
        <ComponentDemo code={sectionUsageCode}>
          <div className="w-full">
            <Section variant="muted" padding="sm" className="rounded-2xl">
              <Container size="md" className="text-center">
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                  Fluid responsive container constraints inside Section wrapper.
                </p>
              </Container>
            </Section>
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

export default LayoutPage;
