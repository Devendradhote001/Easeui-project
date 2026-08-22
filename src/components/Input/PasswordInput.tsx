import React, { useState } from "react";
import { Input, type InputProps } from "./Input";
import { cn } from "@/libs/utils";
import { Eye, EyeOff } from "lucide-react";

type Props = Omit<InputProps, "type">;

export const PasswordInput = React.forwardRef<HTMLInputElement, Props>(({ label, ...props }, ref) => {
  const [show, setShow] = useState(false);

  return (
    <div className="relative w-full">
      <Input
        {...props}
        label={label}
        ref={ref}
        type={show ? "text" : "password"}
        className={cn("pr-10", props.className)}
      />
      <button
        type="button"
        aria-label={show ? "Hide password" : "Show password"}
        onClick={() => setShow((s) => !s)}
        className={cn(
          "absolute right-3 pointer-events-auto flex items-center",
          label ? "bottom-0 h-10" : "top-1/2 -translate-y-1/2"
        )}
        style={{ color: "var(--color-text-subtle)" }}
      >
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
});

PasswordInput.displayName = "PasswordInput";
