import React from "react";
import { Input, type InputProps } from "./Input";

type NumberProps = Omit<InputProps, "type" | "onChange"> & {
  onChange?: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
};

export const NumberInput = React.forwardRef<HTMLInputElement, NumberProps>(
  ({ onChange, step = 1, min, max, label, ...props }, ref) => {
    const handleInc = () => {
      const cur = Number((ref as any)?.current?.value || props.value || 0);
      const next = cur + step;
      if (max !== undefined && next > max) return;
      onChange?.(next);
    };

    const handleDec = () => {
      const cur = Number((ref as any)?.current?.value || props.value || 0);
      const next = cur - step;
      if (min !== undefined && next < min) return;
      onChange?.(next);
    };

    const btnStyle = {
      backgroundColor: "var(--color-surface-control)",
      borderColor: "var(--color-border)",
      color: "var(--color-text)",
    };

    return (
      <div className="flex items-end gap-2 w-full">
        <div className="flex-1">
          <Input {...(props as any)} label={label} ref={ref} type="number" />
        </div>
        <div className="flex flex-col gap-1 mb-0.5">
          <button
            type="button"
            onClick={handleInc}
            className="w-8 h-[19px] flex items-center justify-center rounded text-xs font-bold border"
            style={btnStyle}
          >
            +
          </button>
          <button
            type="button"
            onClick={handleDec}
            className="w-8 h-[19px] flex items-center justify-center rounded text-xs font-bold border"
            style={btnStyle}
          >
            −
          </button>
        </div>
      </div>
    );
  }
);

NumberInput.displayName = "NumberInput";
