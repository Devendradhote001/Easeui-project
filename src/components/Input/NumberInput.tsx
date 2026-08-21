import React, { useState, useRef } from "react";
import { Input, type InputProps } from "./Input";
import { ChevronUp, ChevronDown } from "lucide-react";

type NumberProps = Omit<InputProps, "type" | "onChange"> & {
  onChange?: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
  defaultValue?: number | string;
};

export const NumberInput = React.forwardRef<HTMLInputElement, NumberProps>(
  ({ onChange, step = 1, min, max, defaultValue = 0, value, className, label, ...props }, ref) => {
    const [internalVal, setInternalVal] = useState<number>(
      Number(value !== undefined ? value : defaultValue) || 0
    );
    const inputRef = useRef<HTMLInputElement | null>(null);

    const isControlled = value !== undefined;
    const currentVal = isControlled ? Number(value) : internalVal;

    const updateVal = (newVal: number) => {
      let boundedVal = newVal;
      if (min !== undefined && boundedVal < min) boundedVal = min;
      if (max !== undefined && boundedVal > max) boundedVal = max;

      if (!isControlled) {
        setInternalVal(boundedVal);
      }
      onChange?.(boundedVal);

      if (inputRef.current) {
        inputRef.current.value = String(boundedVal);
      }
    };

    const handleInc = () => {
      updateVal(currentVal + step);
    };

    const handleDec = () => {
      updateVal(currentVal - step);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const num = Number(e.target.value);
      if (!isNaN(num)) {
        updateVal(num);
      }
    };

    return (
      <div className="relative w-full">
        <Input
          {...(props as any)}
          label={label}
          ref={(node) => {
            inputRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) (ref as any).current = node;
          }}
          type="number"
          value={currentVal}
          onChange={handleChange}
          className={`pr-8 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${className || ""}`}
        />
        <div className={`absolute right-1.5 flex flex-col items-center justify-center ${label ? "top-[calc(50%+12px)] -translate-y-1/2" : "top-1/2 -translate-y-1/2"}`}>
          <button
            type="button"
            onClick={handleInc}
            aria-label="Increment value"
            className="p-0.5 rounded text-stone-600 dark:text-stone-300 hover:bg-orange-100 dark:hover:bg-stone-800 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
          >
            <ChevronUp size={12} />
          </button>
          <button
            type="button"
            onClick={handleDec}
            aria-label="Decrement value"
            className="p-0.5 rounded text-stone-600 dark:text-stone-300 hover:bg-orange-100 dark:hover:bg-stone-800 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
          >
            <ChevronDown size={12} />
          </button>
        </div>
      </div>
    );
  }
);
NumberInput.displayName = "NumberInput";
