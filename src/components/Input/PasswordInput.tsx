import React, { useState } from "react";
import { Input, type InputProps } from "./Input";
import { cn } from "@/libs/utils";
import { Eye, EyeOff } from "lucide-react";

type Props = Omit<InputProps, "type">;

export const PasswordInput = React.forwardRef<HTMLInputElement, Props>(
  (props, ref) => {
    const [show, setShow] = useState(false);
    const iconTopClass = props.label ? "top-[calc(50%+12px)]" : "top-1/2";
    return (
      <div className="relative w-full text-left">
        <Input
          {...props}
          ref={ref}
          type={show ? "text" : "password"}
          className={cn("pr-10", props.className)}
        />
        <button
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow((s) => !s)}
          className={cn(
            "absolute right-3 -translate-y-1/2 p-1 rounded-lg text-stone-400 hover:text-orange-600 dark:hover:text-orange-400 cursor-pointer transition-colors",
            iconTopClass
          )}
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";
