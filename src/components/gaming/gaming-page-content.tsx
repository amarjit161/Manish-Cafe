import { Suspense } from "react";
import Image from "next/image";
import { Armchair, Gamepad2, Monitor, RotateCw, Wifi, type LucideIcon } from "lucide-react";
import { GamingBookingWidget } from "@/components/gaming-booking-widget";
import { GamingFaq } from "@/components/gaming/gaming-faq";
import { stationKind } from "@/components/gaming/booking-parts";
import {
  BookingSkeleton,
  HeroChipsSkeleton,
  RateCardSkeleton,
  SetupTileSkeleton,
  TextLineSkeleton,
} from "@/components/gaming/booking-skeleton";
import { HeroIntro } from "@/components/gsap/hero-intro";
import { ParallaxCard, SplitHeading, StaggerIn } from "@/components/gsap/motion";
import { SplineHero } from "@/components/landing/spline-hero";
import { Container } from "@/components/ui/container";
import { cx } from "@/components/ui/cx";
import { DisplayHeading, SectionLabel } from "@/components/ui/section-label";

/**
 * Happy Hours and Party Pack are "EDIT ME" in the design: no real price yet.
 * TODO: owner to give real values, then flip this on and fill PROMO_RATES.
 */
const SHOW_PROMO_RATES = false;

const PROMO_RATES = [
  { title: "Happy Hours", value: "₹___/hr", note: "9AM–12PM" },
  { title: "Party Pack", value: "4 players · 3 hrs", note: "For a group gaming session." },
];

// Design copy. TODO: owner to confirm these rules.
const FLOOR_RULES = [
  "Arrive 5 min early",
  "Slots auto-release after 15 min",
  "Bring your own account login",
  "No food near the rigs",
];

type Station = {
  id: string;
  name: string;
  type: "PC" | "CONSOLE";
  specs: string;
  hourlyRate: number;
};

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** "Xbox Series X + 2 Controllers" -> "Xbox Series X". */
const modelName = (specs: string) => specs.split(/\s*[+,]\s*/)[0].trim();

/** Unique GPU names in the PC specs, lowest first: ["RTX 3060", "RTX 4070"]. */
function gpuNames(stations: Station[]) {
  const found = new Set<string>();
  for (const s of stations) {
    if (s.type !== "PC") continue;
    for (const m of s.specs.matchAll(/\b(RTX|GTX|RX)\s*(\d{3,4})(\s*Ti)?\b/gi)) {
      found.add(`${m[1].toUpperCase()} ${m[2]}${m[3] ? " Ti" : ""}`);
    }
  }
  return [...found].sort((a, b) => Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, "")));
}

/** Everything shown about the floor, derived from the real station list. */
function floorSummary(stations: Station[]) {
  const pcCount = stations.filter((s) => s.type === "PC").length;
  const consoles = stations.filter((s) => s.type === "CONSOLE");
  const consoleCount = consoles.length;
  const ps5s = consoles.filter((s) => stationKind(s) === "PS5");
  const xboxes = consoles.filter((s) => stationKind(s) === "XBOX");
  const otherConsoles = consoleCount - ps5s.length - xboxes.length;
  // Hero chip, e.g. "2 PS5 + 1 Xbox"
  const consoleChip = [
    ps5s.length ? `${ps5s.length} PS5` : null,
    xboxes.length ? `${xboxes.length} Xbox` : null,
    otherConsoles ? plural(otherConsoles, "console", "consoles") : null,
  ]
    .filter(Boolean)
    .join(" + ");
  // Lounge line, e.g. "2 PS5s + Xbox Series X, big screens"
  const loungeText = [
    ps5s.length ? plural(ps5s.length, "PS5", "PS5s") : null,
    xboxes.length === 1 ? modelName(xboxes[0].specs) : xboxes.length ? `${xboxes.length} Xboxes` : null,
    otherConsoles ? plural(otherConsoles, "console", "consoles") : null,
  ]
    .filter(Boolean)
    .join(" + ");
  const gpus = gpuNames(stations);
  const proGearText = `${gpus.length ? `${gpus.join(" & ")} PCs` : "Gaming PCs"}, mechanical keyboards`;
  const rates = stations.map((s) => s.hourlyRate);
  const minRate = rates.length ? Math.min(...rates) : null;
  const ratesVary = rates.length > 0 && Math.max(...rates) !== minRate;
  const rateLabel = minRate === null ? null : `${ratesVary ? "From " : ""}₹${minRate}/hr`;

  const heroChips = [
    pcCount ? plural(pcCount, "gaming PC", "gaming PCs") : null,
    consoleChip || null,
    rateLabel,
  ].filter(Boolean) as string[];

  return { heroChips, rateLabel, proGearText, loungeText, consoleCount };
}

type StationsPromise = Promise<Station[]>;

// --- Parts that need the station list. Each awaits the same promise inside
// its own <Suspense>, so the rest of the page streams without waiting. ------

async function HeroChips({ stations }: { stations: StationsPromise }) {
  const { heroChips } = floorSummary(await stations);
  if (!heroChips.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {heroChips.map((chip) => (
        <li key={chip} className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-fg-2">
          {chip}
        </li>
      ))}
    </ul>
  );
}

async function BookingArea({ stations }: { stations: StationsPromise }) {
  const list = await stations;
  if (list.length === 0) {
    return (
      <p className="rounded-card border border-line bg-panel p-6 text-fg-2">
        No gaming stations are set up yet. Please check back soon.
      </p>
    );
  }
  return <GamingBookingWidget stations={list} />;
}

function RatesShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="pt-14 md:pt-[90px]">
      <Container>
        <SectionLabel index="02" tone="cyan">
          Rates
        </SectionLabel>
        <SplitHeading>
          <DisplayHeading className="mt-3 mb-6 text-[34px] leading-[1.05] md:mb-7 md:text-[52px]">
            Simple pricing.
          </DisplayHeading>
        </SplitHeading>
        {children}
      </Container>
    </section>
  );
}

async function RatesSection({ stations }: { stations: StationsPromise }) {
  const { rateLabel } = floorSummary(await stations);
  if (!rateLabel) return null;
  return (
    <RatesShell>
      <StaggerIn className={cx("grid gap-3", SHOW_PROMO_RATES ? "md:grid-cols-3" : "md:grid-cols-[minmax(0,408px)]")}>
        <RateCard title="Hourly" tag="Standard" value={rateLabel} note="Pay for the time you book." highlight />
        {SHOW_PROMO_RATES
          ? PROMO_RATES.map((r) => <RateCard key={r.title} title={r.title} value={r.value} note={r.note} />)
          : null}
      </StaggerIn>
    </RatesShell>
  );
}

async function ProGearText({ stations }: { stations: StationsPromise }) {
  const { proGearText } = floorSummary(await stations);
  // GPUs come from station specs; "mechanical keyboards" is design copy.
  return <p className="mt-1 text-fg-2">{proGearText}</p>;
}

async function ConsoleLoungeTile({ stations }: { stations: StationsPromise }) {
  const { consoleCount, loungeText } = floorSummary(await stations);
  if (!consoleCount) return null;
  return (
    <SetupTile icon={Gamepad2} title="Console lounge" text={`${loungeText}, big screens`} teal className="sm:col-span-2" />
  );
}

/**
 * The /gaming page. `stations` is a promise: the hero, headings, rules and FAQ
 * render straight away, and the parts that need stations stream in behind
 * skeletons of the same size.
 */
export function GamingPageContent({ stations }: { stations: StationsPromise }) {
  return (
    <div className="theme-dark overflow-x-clip pb-16 md:pb-24">
      {/* 1. Hero */}
      <section className="relative">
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
        <Container className="grid items-center gap-6 pt-8 md:gap-10 md:pt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,694px)]">
          <HeroIntro className="flex flex-col gap-4 md:gap-5">
            <SectionLabel index="01" tone="cyan">
              Gaming floor
            </SectionLabel>
            <SplitHeading immediate>
              <DisplayHeading as="h1" className="text-[52px] leading-[0.95] md:text-[88px] tracking-[-0.05em]">
                <span className="block">Gaming</span> <span className="block text-lime">House</span>
              </DisplayHeading>
            </SplitHeading>
            <p className="max-w-[490px] text-base md:text-lg text-fg-2">
              High-end gaming PCs and PS5 consoles. Pick your station, pick your slot, and walk straight in.
            </p>
            <Suspense fallback={<HeroChipsSkeleton />}>
              <HeroChips stations={stations} />
            </Suspense>
            {/* "● N STATIONS FREE NOW" pill is hidden on purpose: the page only
                knows bookings for one station at a time, so the number can't be
                computed. TODO: connect backend (per-station availability). */}
          </HeroIntro>

          <ParallaxCard className="relative aspect-[350/224] overflow-hidden rounded-card border border-line bg-panel lg:aspect-auto lg:h-[460px]">
            <SplineHero />
            <span className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-2 rounded-full border border-line-strong bg-ink/70 px-3 py-1.5 font-mono text-xs uppercase text-lime backdrop-blur">
              <span className="size-2 rounded-full bg-lime ring-2 ring-lime/30" aria-hidden />
              3D Spline scene
            </span>
            <span className="pointer-events-none absolute bottom-3.5 left-3.5 flex items-center gap-2 rounded-full border border-line-strong bg-ink/70 px-3 py-1.5 font-mono text-xs text-fg backdrop-blur">
              <RotateCw aria-hidden className="size-3.5" /> Drag to look around
            </span>
          </ParallaxCard>
        </Container>
      </section>

      {/* 2. Booking */}
      <section id="book" className="scroll-mt-28 pt-12 md:pt-[70px]">
        <Container>
          <SectionLabel tone="cyan">Gaming / Reservations</SectionLabel>
          <SplitHeading>
            <DisplayHeading className="mt-3 mb-6 text-[34px] leading-[1.05] md:mb-7 md:text-[52px]">
              Pick your rig. Lock it in.
            </DisplayHeading>
          </SplitHeading>
          <Suspense fallback={<BookingSkeleton />}>
            <BookingArea stations={stations} />
          </Suspense>
        </Container>
      </section>

      {/* 3. Rates */}
      <Suspense
        fallback={
          <RatesShell>
            <RateCardSkeleton />
          </RatesShell>
        }
      >
        <RatesSection stations={stations} />
      </Suspense>

      {/* 4. What's inside */}
      <section className="pt-14 md:pt-[90px]">
        <Container>
          <SectionLabel index="03" tone="cyan">
            The setup
          </SectionLabel>
          <SplitHeading>
            <DisplayHeading className="mt-3 mb-6 text-[34px] leading-[1.05] md:mb-7 md:text-[52px]">
              What&rsquo;s inside.
            </DisplayHeading>
          </SplitHeading>
          <StaggerIn className="grid gap-3 lg:grid-cols-2" stagger={0.12}>
            <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-card border border-line-strong p-4 lg:min-h-[352px] md:p-5">
              <Image
                src="/gaming-stations.webp"
                alt="Row of gaming PCs with glowing blue monitors"
                fill
                sizes="(max-width: 1023px) 100vw, 640px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" aria-hidden />
              <span className="absolute left-3.5 top-3.5 rounded-full border border-line-strong bg-ink/70 px-3 py-1.5 font-mono text-[11px] uppercase text-cyan backdrop-blur">
                Gaming room preview
              </span>
              <div className="relative">
                <Monitor aria-hidden className="size-4 text-cyan" />
                <h3 className="mt-2 font-display text-[26px] font-bold tracking-[-0.04em] text-fg md:text-[30px]">
                  Pro gear
                </h3>
                <Suspense fallback={<TextLineSkeleton />}>
                  <ProGearText stations={stations} />
                </Suspense>
              </div>
            </div>

            <StaggerIn className="grid gap-3 sm:grid-cols-2" stagger={0.1}>
              <Suspense fallback={<SetupTileSkeleton className="sm:col-span-2" />}>
                <ConsoleLoungeTile stations={stations} />
              </Suspense>
              {/* Design copy. TODO: owner to confirm. */}
              <SetupTile icon={Wifi} title="Fast internet" text="Low-ping wired connection" />
              <SetupTile icon={Armchair} title="AC & comfy seats" text="Air-conditioned gaming floor" />
            </StaggerIn>
          </StaggerIn>
        </Container>
      </section>

      {/* 5. Floor rules */}
      <section className="pt-14 md:pt-[90px]">
        <Container>
          <SectionLabel index="04" tone="cyan">
            Floor rules
          </SectionLabel>
          <StaggerIn as="ol" stagger={0.08} className="mt-4 grid rounded-card border border-line bg-panel px-4 md:grid-cols-4 md:gap-6 md:px-7 md:py-5">
            {FLOOR_RULES.map((rule, i) => (
              <li
                key={rule}
                className="flex items-baseline gap-3 border-line py-3.5 not-last:border-b md:flex-col md:gap-1 md:border-b-0! md:py-0"
              >
                <span className="font-mono text-lg text-lime md:text-[22px]">0{i + 1}</span>
                <span className="font-bold text-fg md:text-[17px]">{rule}</span>
              </li>
            ))}
          </StaggerIn>
        </Container>
      </section>

      {/* 6. FAQ */}
      <section className="pt-14 md:pt-[80px]">
        <Container className="grid gap-6 lg:grid-cols-[340px_1fr] lg:gap-10">
          <div>
            <SectionLabel index="05" tone="cyan">
              Quick answers
            </SectionLabel>
            <SplitHeading>
              <DisplayHeading className="mt-3 text-[34px] leading-[1.05] md:text-[52px]">Gaming FAQ.</DisplayHeading>
            </SplitHeading>
            <p className="mt-3 text-fg-2">Good to know before you book.</p>
          </div>
          <GamingFaq />
        </Container>
      </section>
    </div>
  );
}

function RateCard({
  title,
  tag,
  value,
  note,
  highlight,
}: {
  title: string;
  tag?: string;
  value: string;
  note: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cx(
        "rounded-card border p-5 md:p-6",
        highlight ? "border-lime-edge bg-lime-tint" : "border-line bg-panel",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-bold tracking-[-0.04em] text-fg">{title}</h3>
        {tag ? (
          <span className="rounded-full border border-lime-edge bg-lime-chip px-3 py-1 font-mono text-xs uppercase text-lime">
            {tag}
          </span>
        ) : null}
      </div>
      <p className={cx("mt-3 font-mono text-[30px] md:text-[34px]", highlight ? "text-lime" : "text-fg")}>{value}</p>
      <p className="mt-2 text-fg-2">{note}</p>
    </div>
  );
}

function SetupTile({
  icon: Icon,
  title,
  text,
  teal,
  className,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  teal?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "rounded-card border p-4 md:p-5",
        teal ? "border-[#244047] bg-[#13242A]" : "border-line bg-panel",
        className,
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
        <Icon aria-hidden className="size-4" />
      </span>
      <h3 className="mt-3 font-display text-[22px] font-bold tracking-[-0.04em] text-fg xl:text-[24px]">{title}</h3>
      <p className="mt-1 text-fg-2">{text}</p>
    </div>
  );
}
