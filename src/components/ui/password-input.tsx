"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "./input";

type Props = Omit<React.ComponentProps<typeof Input>, "type" | "trailing">;

/** Input with a show/hide toggle. Still submits as a normal password field. */
export function PasswordInput(props: Props) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="flex size-11 items-center justify-center rounded-full text-fg-2 hover:text-fg"
        >
          <Icon aria-hidden className="size-[18px]" strokeWidth={1.75} />
        </button>
      }
    />
  );
}
