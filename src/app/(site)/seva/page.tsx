import { BadgeCheck, Lock, Zap } from "lucide-react";
import { SevaPageContent } from "@/components/seva-page-content";
import { HeroIntro } from "@/components/gsap/hero-intro";
import { Container } from "@/components/ui/container";
import { DisplayHeading, SectionLabel } from "@/components/ui/section-label";

const TRUST_POINTS = [
  { icon: BadgeCheck, label: "Govt-format documentation" },
  { icon: Lock, label: "Your details kept confidential" },
  { icon: Zap, label: "Fast, in-person turnaround" },
];

export default function SevaPage() {
  return (
    <div className="theme-dark overflow-x-clip">
      <section className="relative overflow-hidden border-b border-line bg-seva-bg">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-4 top-4 font-deva text-[120px] md:text-[220px] leading-none text-saffron/[0.14]"
        >
          सेवा
        </span>
        <Container className="relative pt-10 md:pt-16 pb-10 md:pb-14">
          <HeroIntro className="flex flex-col gap-4">
            <SectionLabel index="03" tone="saffron">
              Authorized digital Seva center
            </SectionLabel>
            <DisplayHeading as="h1" className="text-[44px] leading-[1] md:text-[72px] tracking-[-0.05em]">
              Online Seva
            </DisplayHeading>
            <p className="max-w-2xl text-base md:text-lg text-seva-text">
              Aadhar, PAN, certificates and other government services — pick a service and our staff will take care
              of the paperwork for you.
            </p>
          </HeroIntro>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3 max-w-3xl">
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-[12px] border border-seva-tile-line bg-seva-tile px-4 py-3"
              >
                <Icon aria-hidden className="size-[18px] shrink-0 text-saffron" strokeWidth={1.75} />
                <span className="text-[15px] font-medium text-seva-text-2">{label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-seva-bg/60 py-12 md:py-16">
        <Container>
          <SevaPageContent />
        </Container>
      </section>
    </div>
  );
}
