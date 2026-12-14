"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cx } from "@/components/ui/cx";
import { PHONE_DISPLAY } from "@/config/contact";

// Questions and the first answer come from the design spec.
// TODO: owner to confirm the cancel and own-controller answers (written for
// the redesign, not taken from an existing policy).
const FAQS = [
  {
    q: "Can I extend my session?",
    a: "Ask at the counter before your slot ends. You can extend if the station is free for the next slot.",
  },
  {
    q: "Can I cancel a booking?",
    a: `Call or WhatsApp us on ${PHONE_DISPLAY} as early as you can, so we can free the slot for someone else.`,
  },
  {
    q: "Do I need an account to book?",
    a: "No. Just pick a slot and enter your name and phone number. You pay at the counter when you arrive.",
  },
  {
    q: "Can I bring my own controller?",
    a: "Ask at the counter when you arrive and we'll check it works with your station.",
  },
];

export function GamingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <ul className="space-y-2">
      {FAQS.map((faq, index) => {
        const open = openIndex === index;
        const panelId = `gaming-faq-${index}`;
        return (
          <li key={faq.q} className={cx("rounded-[14px] border bg-panel", open ? "border-line-strong" : "border-line")}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-base font-bold text-fg md:px-5 md:py-3.5 md:text-[17px]"
              >
                {faq.q}
                <span
                  aria-hidden
                  className={cx(
                    "flex size-11 shrink-0 items-center justify-center rounded-lg border md:size-[44px]",
                    open ? "border-lime-edge bg-lime-tint text-lime" : "border-line-strong bg-panel-2 text-fg-2",
                  )}
                >
                  {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </span>
              </button>
            </h3>
            <div id={panelId} hidden={!open} className="px-4 pb-4 text-fg-2 md:px-5 md:pb-5">
              {faq.a}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
