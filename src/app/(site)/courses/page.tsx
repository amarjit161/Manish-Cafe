import { CoursesPageContent } from "@/components/courses-page-content";
import { HeroIntro } from "@/components/gsap/hero-intro";
import { Container } from "@/components/ui/container";
import { DisplayHeading, SectionLabel } from "@/components/ui/section-label";

export default function CoursesPage() {
  return (
    <div className="theme-dark overflow-x-clip pb-16 md:pb-24">
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 size-[420px] rounded-full bg-lime/10 blur-3xl"
        />
        <Container className="relative pt-10 md:pt-16 pb-10 md:pb-12">
          <HeroIntro className="flex flex-col gap-4">
            <SectionLabel index="04">Learn job-ready skills</SectionLabel>
            <DisplayHeading as="h1" className="text-[44px] leading-[1] md:text-[72px] tracking-[-0.05em]">
              Skill <span className="text-lime">Courses</span>
            </DisplayHeading>
            <p className="max-w-2xl text-base md:text-lg text-fg-2">
              Practical, job-ready computer courses taught in small batches — pick a course and send us an enquiry.
            </p>
          </HeroIntro>
        </Container>
      </section>

      <Container>
        <CoursesPageContent />
      </Container>
    </div>
  );
}
