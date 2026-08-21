import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Button } from "@/components/Button/Button";
import { Modal } from "@/components/Modal/Modal";

const ModalPage = () => {
  const [lightModal, setLightModal] = useState(false);
  const [darkModal, setDarkModal] = useState(false);
  const [outlineModal, setOutlineModal] = useState(false);

  const usageCode = `import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";

const [isOpen, setIsOpen] = useState(false);

<Button variant="primary" onClick={() => setIsOpen(true)}>
  Open Modal
</Button>

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Account Notification"
  description="Your new configuration has been saved successfully."
  variant="light"
  size="sm"
>
  <p className="text-sm">Additional modal body content.</p>
</Modal>`;

  const propsData = [
    {
      prop: "isOpen",
      type: "boolean",
      default: "false",
      description: "Controls visibility state of the modal overlay",
    },
    {
      prop: "variant",
      type: '"light" | "dark" | "outline"',
      default: '"light"',
      description: "Visual design theme of the modal box",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Width and padding dimension preset",
    },
    {
      prop: "title",
      type: "string",
      default: "-",
      description: "Header title rendered inside modal",
    },
    {
      prop: "description",
      type: "string",
      default: "-",
      description: "Descriptive body copy rendered beneath the title",
    },
    {
      prop: "onClose",
      type: "() => void",
      default: "-",
      description: "Callback triggered when clicking close button or backdrop",
    },
    {
      prop: "onDone",
      type: "() => void",
      default: "-",
      description: "Callback triggered when confirming the primary action",
    },
    {
      prop: "doneText",
      type: "string",
      default: '"Done"',
      description: "Text label on the confirmation button",
    },
    {
      prop: "closeText",
      type: "string",
      default: '"Close"',
      description: "Text label on the dismiss button",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-2 sm:p-4 space-y-12 text-left">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50">
          Modal
        </h1>
        <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300">
          Interactive dialog overlay with backdrop blur, smooth GSAP entrance scale, and orange-peach action buttons.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
          Modal Theme Variants
        </h2>
        <ComponentDemo code={usageCode}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="primary"
              size="sm"
              hoverAnimation="bounce"
              onClick={() => setLightModal(true)}
            >
              Light Modal
            </Button>
            <Modal
              variant="light"
              size="sm"
              title="Light Modal"
              description="Clean modal styling optimized for clarity and focus."
              isOpen={lightModal}
              onClose={() => setLightModal(false)}
              onDone={() => setLightModal(false)}
            >
              <div className="p-3 bg-orange-50 dark:bg-stone-800 rounded-xl text-xs sm:text-sm text-stone-700 dark:text-stone-200">
                You can place custom interactive form fields and widgets here.
              </div>
            </Modal>

            <Button
              variant="dark"
              size="sm"
              hoverAnimation="scale"
              onClick={() => setDarkModal(true)}
            >
              Dark Modal
            </Button>
            <Modal
              variant="dark"
              size="md"
              title="Dark Theme Dialog"
              description="High contrast dark backdrop with peach action accents."
              isOpen={darkModal}
              onClose={() => setDarkModal(false)}
              onDone={() => setDarkModal(false)}
            >
              <div className="p-3 bg-stone-800 rounded-xl text-xs sm:text-sm text-stone-200">
                Seamlessly integrated with application dark mode tokens.
              </div>
            </Modal>

            <Button
              variant="outline"
              size="sm"
              hoverAnimation="jiggle"
              onClick={() => setOutlineModal(true)}
            >
              Outline Modal
            </Button>
            <Modal
              variant="outline"
              size="sm"
              title="Peach Outline"
              description="Glassmorphic overlay with warm peach borders."
              isOpen={outlineModal}
              onClose={() => setOutlineModal(false)}
              onDone={() => setOutlineModal(false)}
            >
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                Frosted glass appearance for modern dashboards.
              </p>
            </Modal>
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

export default ModalPage;
