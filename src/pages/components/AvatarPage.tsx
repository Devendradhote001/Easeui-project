import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Avatar, AvatarGroup } from "@/components/Avatar/Avatar";

const AvatarPage = () => {
  const basicUsageCode = `import { Avatar, AvatarGroup } from "@/components/Avatar";

<Avatar
  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  alt="Amit Swain"
  size="xl"
  status="online"
/>
<Avatar
  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  alt="Alex Rivers"
  size="lg"
  status="busy"
/>
<Avatar
  src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80"
  alt="Taylor Morgan"
  size="md"
  status="away"
/>
<Avatar
  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
  alt="Jordan Lee"
  size="sm"
  status="offline"
/>
<Avatar fallback="AS" size="md" status="online" />

<AvatarGroup max={4}>
  <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" />
  <Avatar src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" />
  <Avatar src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80" />
  <Avatar src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80" />
  <Avatar fallback="AS" />
</AvatarGroup>`;

  const propsData = [
    {
      prop: "src",
      type: "string",
      default: "-",
      description: "Image source URL for the avatar",
    },
    {
      prop: "alt",
      type: "string",
      default: "-",
      description: "Alternative text and initials generator source",
    },
    {
      prop: "fallback",
      type: "string",
      default: "-",
      description: "Fallback text or initials displayed when image fails",
    },
    {
      prop: "size",
      type: '"xs" | "sm" | "md" | "lg" | "xl"',
      default: '"md"',
      description: "Preset dimensions of the avatar",
    },
    {
      prop: "shape",
      type: '"circle" | "square"',
      default: '"circle"',
      description: "Border radius shape of the avatar frame",
    },
    {
      prop: "status",
      type: '"online" | "busy" | "away" | "offline"',
      default: "-",
      description: "Presence status indicator badge dot rendered dynamically in code (green, red, orange, gray)",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Avatar
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          User profile images with initials fallback, online status badges, size scales, and overlapping group stacks.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Sizes & Status Indicators
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex flex-wrap items-center justify-center gap-8 py-6">
            <div className="flex flex-col items-center gap-1.5">
              <Avatar
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                alt="Amit Swain"
                size="xl"
                status="online"
              />
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">Online</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <Avatar
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
                alt="Alex Rivers"
                size="lg"
                status="busy"
              />
              <span className="text-[11px] font-semibold text-red-600 dark:text-red-400">Busy</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <Avatar
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80"
                alt="Taylor Morgan"
                size="md"
                status="away"
              />
              <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">Away</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <Avatar
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
                alt="Jordan Lee"
                size="sm"
                status="offline"
              />
              <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">Offline</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <Avatar fallback="AS" size="md" status="online" />
              <span className="text-[11px] font-semibold text-orange-600 dark:text-orange-400">Fallback</span>
            </div>
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Avatar Group Stack
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex items-center justify-center py-6">
            <AvatarGroup max={4}>
              <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" />
              <Avatar src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" />
              <Avatar src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80" />
              <Avatar src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80" />
              <Avatar fallback="AS" />
              <Avatar fallback="Dev" />
            </AvatarGroup>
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

export default AvatarPage;
