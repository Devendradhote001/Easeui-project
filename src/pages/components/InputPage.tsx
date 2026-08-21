import ComponentDemo from "@/pages/ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Input } from "@/components";
import { PasswordInput } from "@/components/Input/PasswordInput";
import {
  AnimatedInput,
  FloatingLabelInput,
  InputWithIcon,
  NumberInput,
  Textarea,
} from "@/components/Input";
import { Search } from "lucide-react";

const InputPage = () => {
  const standardInputsCode = `<div className="flex flex-col gap-4 w-full max-w-md">
  <Input label="Full Name" placeholder="Amit Swain" size="sm" />
  <Input label="Email" type="email" placeholder="amit@example.com" size="md" />
  <Input label="Website" placeholder="https://example.com" size="lg" />
</div>`;

  const interactiveTypesCode = `<div className="flex flex-col gap-4 w-full max-w-md">
  <AnimatedInput label="Animated Focus Glow" placeholder="Click to see peach glow" />
  <FloatingLabelInput label="Floating Label" placeholder="" />
  <InputWithIcon label="Search Query" icon={<Search size={16} />} placeholder="Search components, tokens..." />
  <PasswordInput label="Secure Password" />
  <NumberInput label="Quantity" defaultValue={5} min={1} max={50} />
  <Textarea label="Message / Notes" placeholder="Type your detailed notes here..." rows={3} />
</div>`;

  const propsData = [
    {
      prop: "label",
      type: "string",
      default: "-",
      description: "Descriptive label displayed above the input field",
    },
    {
      prop: "placeholder",
      type: "string",
      default: "-",
      description: "Placeholder text rendered inside the input",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Dimension preset affecting font size and padding",
    },
    {
      prop: "tone",
      type: '"default" | "error" | "success"',
      default: '"default"',
      description: "Semantic validation tone style",
    },
    {
      prop: "error",
      type: "string",
      default: "-",
      description: "Error message rendered beneath the input in red",
    },
    {
      prop: "hint",
      type: "string",
      default: "-",
      description: "Helper text rendered beneath the input",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables interaction and dims opacity",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Input
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Form input controls with floating labels, icons, number steppers, password visibility toggles, textareas, and GSAP glow effects.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Standard Inputs
        </h2>
        <ComponentDemo code={standardInputsCode}>
          <div className="flex flex-col gap-4 w-full max-w-sm sm:max-w-md">
            <Input
              label="Full Name"
              placeholder="Amit Swain"
              size="sm"
            />
            <Input
              label="Email"
              type="email"
              placeholder="amit@example.com"
              size="md"
            />
            <Input
              label="Website"
              placeholder="https://example.com"
              size="lg"
            />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Interactive Input Variants
        </h2>
        <ComponentDemo code={interactiveTypesCode}>
          <div className="flex flex-col gap-4 w-full max-w-sm sm:max-w-md">
            <AnimatedInput label="Animated Focus Glow" placeholder="Click to see peach glow" />
            <FloatingLabelInput label="Floating Label" placeholder="" />
            <InputWithIcon label="Search Query" icon={<Search size={16} />} placeholder="Search components, tokens..." />
            <PasswordInput label="Secure Password" />
            <NumberInput label="Quantity" defaultValue={5} min={1} max={50} />
            <Textarea label="Message / Notes" placeholder="Type your detailed notes here..." rows={3} />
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

export default InputPage;
