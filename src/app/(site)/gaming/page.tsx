import { prisma } from "@/lib/prisma";
import { GamingBookingWidget } from "@/components/gaming-booking-widget";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { HeroIntro } from "@/components/gsap/hero-intro";
import { Container } from "@/components/ui/container";
import { DisplayHeading, SectionLabel } from "@/components/ui/section-label";

export const dynamic = "force-dynamic";

export default async function GamingPage() {
  const stations = await prisma.station.findMany({
    where: { isActive: true },
    orderBy: [{ type: "asc" }, { name: "asc" }],
  });

  return (
    <div className="theme-dark overflow-x-clip pb-16 md:pb-24">
      <section className="relative">
        {/* Faint cyan grid behind the hero (gaming accent) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(61,224,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(61,224,255,0.07) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
            maskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
        <Container className="grid items-center gap-8 pt-10 md:pt-16 pb-10 lg:grid-cols-[1fr_minmax(0,520px)]">
          <HeroIntro className="flex flex-col gap-4">
            <SectionLabel index="01" tone="cyan">
              Gaming parlor
            </SectionLabel>
            <DisplayHeading as="h1" className="text-[44px] leading-[1] md:text-[72px] tracking-[-0.05em]">
              Gaming <span className="text-lime">House</span>
            </DisplayHeading>
            <p className="max-w-xl text-base md:text-lg text-fg-2">
              High-end gaming PCs and PS5 consoles. Pick your station, pick your slot, and walk straight in.
            </p>
          </HeroIntro>

          <div className="relative hidden lg:block h-80 overflow-hidden rounded-card border border-line bg-panel">
            <HeroCanvas variant="gaming" interactive />
            <span className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-line-strong bg-ink/70 px-3 py-1.5 font-mono text-xs text-fg-2">
              Drag to look around
            </span>
          </div>
        </Container>
      </section>

      <Container>
        {stations.length === 0 ? (
          <p className="rounded-card border border-line bg-panel p-6 text-fg-2">
            No gaming stations are set up yet. Please check back soon.
          </p>
        ) : (
          <GamingBookingWidget stations={stations} />
        )}
      </Container>
    </div>
  );
}
