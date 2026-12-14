"use client";

import { useState } from "react";
import { SEVA_SERVICES } from "@/lib/site-data";
import { SevaRequestForm } from "@/components/seva-request-form";
import { Reveal } from "@/components/gsap/reveal";
import { TiltCard } from "@/components/gsap/tilt-card";

export function SevaPageContent() {
  const [selected, setSelected] = useState<string>(SEVA_SERVICES[0].name);
  const [formKey, setFormKey] = useState(0);

  function chooseService(name: string) {
    setSelected(name);
    setFormKey((k) => k + 1);
    document.getElementById("seva-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <Reveal stagger className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12 md:mb-16">
        {SEVA_SERVICES.map((service) => (
          <TiltCard key={service.id} maxTilt={5}>
            <button
              onClick={() => chooseService(service.name)}
              className="w-full h-full min-h-[96px] bg-seva-tile rounded-[12px] border border-seva-tile-line p-4 flex flex-col items-start justify-between text-left gap-3 hover:border-saffron hover:shadow-[0_0_28px_-10px_rgba(255,138,31,0.6)] transition-[border-color,box-shadow]"
            >
              <span className="material-symbols-outlined text-saffron text-2xl">
                {service.icon}
              </span>
              <span className="text-[15px] font-bold leading-snug text-fg">{service.name}</span>
            </button>
          </TiltCard>
        ))}
      </Reveal>

      <Reveal>
        <SevaRequestForm key={formKey} preselected={selected} />
      </Reveal>
    </>
  );
}
