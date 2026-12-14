import { Minus, Plus } from "lucide-react";
import { PHONE_DISPLAY } from "@/config/contact";
import { StaggerIn } from "@/components/gsap/motion";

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

/**
 * Native <details>/<summary>: every answer is in the server-rendered HTML
 * (readable by search engines) even while collapsed, and it works without JS.
 * The shared name makes it an exclusive accordion in supporting browsers.
 */
export function GamingFaq() {
  return (
    <StaggerIn className="space-y-2" stagger={0.08}>
      {FAQS.map((faq, index) => (
        <details
          key={faq.q}
          name="gaming-faq"
          open={index === 0}
          className="group rounded-[14px] border border-line bg-panel open:border-line-strong"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-left text-base font-bold text-fg md:px-5 md:py-3.5 md:text-[17px] [&::-webkit-details-marker]:hidden">
            <h3>{faq.q}</h3>
            <span
              aria-hidden
              className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-panel-2 text-fg-2 group-open:border-lime-edge group-open:bg-lime-tint group-open:text-lime"
            >
              <Plus className="size-4 group-open:hidden" />
              <Minus className="hidden size-4 group-open:block" />
            </span>
          </summary>
          <div className="px-4 pb-4 text-fg-2 md:px-5 md:pb-5">{faq.a}</div>
        </details>
      ))}
    </StaggerIn>
  );
}
