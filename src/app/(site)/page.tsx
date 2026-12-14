import Image from "next/image";
import Link from "next/link";
import {
  ChartColumn,
  Check,
  Clock,
  Code,
  FileText,
  Gamepad2,
  House,
  IdCard,
  MapPin,
  Phone,
  Plane,
  Printer,
  RotateCw,
  ShoppingBasket,
  Users,
  Vote,
  type LucideIcon,
} from "lucide-react";
import { COURSES, SEVA_SERVICES } from "@/lib/site-data";
import { ADDRESS, HOURS_RANGE, JUSTDIAL_URL, MAPS_URL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/config/contact";
import { ArrowCircle, LinkButton } from "@/components/ui/button";
import { cardClasses } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { cx } from "@/components/ui/cx";
import { DisplayHeading, SectionLabel } from "@/components/ui/section-label";
import { Ticker } from "@/components/ui/ticker";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { SplineHero } from "@/components/landing/spline-hero";
import { BookingPreview } from "@/components/landing/booking-preview";

const TICKER_ITEMS = ["Gaming", "Aadhaar Update", "PAN Card", "Tally Prime", "PS5", "Python", "Print & Scan"];

// PLACEHOLDER figures from the design; replace with real numbers.
const STATS = [
  { value: "12+", label: "Gaming Rigs" },
  { value: "50+", label: "Seva Services" },
  { value: "500+", label: "Students Trained" },
];

const SEVA_ICONS: Record<(typeof SEVA_SERVICES)[number]["id"], LucideIcon> = {
  "aadhar-update": IdCard,
  "pan-application": FileText,
  "income-certificate": ChartColumn,
  "caste-certificate": Users,
  "domicile-certificate": House,
  "passport-assistance": Plane,
  "voter-id": Vote,
  "ration-card": ShoppingBasket,
};

// Display copy for the three featured courses (names, fees and durations come
// from site-data.ts). Category and bullet points are design copy.
const COURSE_COPY: Record<string, { category: string; points: string[] }> = {
  "tally-prime": { category: "Accounting", points: ["Bookkeeping & ledgers", "GST billing and returns", "Inventory & reporting"] },
  "ms-office": { category: "Productivity", points: ["Word documents & formatting", "Excel formulas and charts", "PowerPoint presentations"] },
  "python-beginners": { category: "Programming", points: ["Python fundamentals", "Loops, functions & data", "Hands-on mini projects"] },
};
const FEATURED_COURSES = COURSES.slice(0, 3);
const MORE_COURSES = COURSES.slice(3);
const POPULAR_COURSE_ID = "python-beginners"; // PLACEHOLDER: design marks Python as "Most Popular"

const WHY_US = ["Fast Internet", "AC & Comfortable Seating", "Friendly Staff", "Affordable Prices"];

const CHECKLIST = ["Original ID and photocopies", "Proof of address, if required", "Mobile phone for OTPs"];

function SectionIntro({
  index,
  label,
  title,
  aside,
  tone = "lime",
  className,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  tone?: "lime" | "saffron";
  className?: string;
}) {
  return (
    <div className={cx("flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="space-y-3">
        <SectionLabel index={index} tone={tone}>
          {label}
        </SectionLabel>
        <DisplayHeading className="text-[30px] leading-[1.1] md:text-[46px] xl:text-[50px]">{title}</DisplayHeading>
      </div>
      {aside ? <p className="hidden lg:block max-w-[300px] text-fg-2 pb-2">{aside}</p> : null}
    </div>
  );
}

function BentoLabel({ icon: Icon, children, tone }: { icon: LucideIcon; children: string; tone: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className={cx("flex size-[38px] items-center justify-center rounded-[10px]", tone)}>
        <Icon aria-hidden className="size-[18px]" strokeWidth={1.75} />
      </span>
      <span className={cx("font-mono text-xs uppercase", tone.split(" ").find((c) => c.startsWith("text-")))}>
        {children}
      </span>
    </div>
  );
}

function MapIllustration() {
  return (
    <svg viewBox="0 0 680 390" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="680" height="390" fill="#141821" />
      <path d="M20 40 L150 30 L160 90 L90 140 L10 120Z" fill="#1d2a1d" />
      <path d="M100 300 L200 280 L230 340 L170 390 L90 380Z" fill="#1d2a1d" />
      <path d="M600 200 L680 190 L680 330 L620 320Z" fill="#1d2a1d" />
      <path d="M480 0 C470 90 560 140 600 230 C630 300 640 350 680 390" stroke="#18272a" strokeWidth="38" fill="none" />
      <g stroke="#2e3546" strokeWidth="2" fill="none">
        <path d="M0 110 L160 150 L300 120 L420 170 L560 110 L680 70" />
        <path d="M0 250 L140 230 L260 260 L400 300 L520 260 L680 250" />
        <path d="M60 0 L120 160 L100 260 L140 390" />
        <path d="M250 0 L280 140 L240 300 L260 390" />
        <path d="M420 0 L380 120 L430 230 L400 390" />
        <path d="M560 0 L520 120 L560 230 L540 390" />
        <path d="M0 340 L200 330 L360 360 L520 340 L680 360" />
      </g>
      <g stroke="#556074" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M0 195 L140 190 L300 230 L460 200 L680 220" />
        <path d="M120 390 L260 280 L360 180 L470 60 L520 0" />
      </g>
    </svg>
  );
}

export default function HomePage() {
  const featured = FEATURED_COURSES.map((course) => ({ course, copy: COURSE_COPY[course.id] }));

  return (
    <div className="theme-dark overflow-x-clip">
      {/* Hero */}
      <Container className="grid items-center gap-8 pt-8 md:pt-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,697px)] lg:gap-10">
        <div className="flex flex-col gap-6 md:gap-7">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#344226] bg-[#192117] px-3 py-1.5 font-mono text-xs uppercase text-lime">
            <span className="size-1.5 rounded-full bg-lime" aria-hidden />
            Open today · {HOURS_RANGE}
          </p>
          <DisplayHeading
            as="h1"
            className="text-[56px] leading-[0.92] md:text-[80px] xl:text-[95px] xl:leading-[86px] tracking-[-0.05em]"
          >
            <span className="block text-lime">Play.</span>
            <span className="block">Print.</span>
            <span className="block">Upskill.</span>
          </DisplayHeading>
          <p className="max-w-[500px] text-base md:text-lg text-fg-2">
            Gaming PCs &amp; PS5, government services, and computer courses — all under one roof, right in your
            neighbourhood.
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/gaming" arrow>
              Book Gaming Slot
            </LinkButton>
            <LinkButton href="/seva" variant="saffron-outline">
              Get Seva Help
            </LinkButton>
          </div>
          <dl className="flex gap-6 md:gap-8 border-t border-line pt-6 max-w-[493px] whitespace-nowrap">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-1">
                <dt className="text-[15px] text-fg-2">{s.label}</dt>
                <dd className="font-mono text-[23px] text-fg">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative aspect-[697/568] max-md:aspect-[350/265] overflow-hidden rounded-card border border-line bg-panel">
          <SplineHero />
          <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-ink/70 px-3 py-1.5 font-mono text-xs uppercase text-lime backdrop-blur">
              <span className="size-2 rounded-full bg-lime ring-2 ring-lime/30" aria-hidden />
              3D Spline scene
            </span>
            <span className="truncate font-mono text-xs uppercase text-muted md:hidden">01 / Interactive stage</span>
          </div>
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 rounded-full border border-line-strong bg-ink/70 px-3 py-1.5 font-mono text-xs text-fg backdrop-blur">
              <RotateCw aria-hidden className="size-3.5" /> Drag to look around
            </span>
            <span className="hidden md:block font-mono text-xs uppercase text-muted">01 / Interactive stage</span>
          </div>
        </div>
      </Container>

      <Ticker items={TICKER_ITEMS} className="mt-6 md:mt-12" />

      {/* Bento */}
      <Container className="mt-8 md:mt-10">
        <SectionIntro
          index="01"
          label="The neighbourhood hub"
          title={
            <>
              Everything you need,
              <br className="hidden md:block" /> one stop.
            </>
          }
          aside="Four reasons to drop in. One door to walk through."
        />
        <div className="mt-6 grid gap-4 lg:grid-cols-[550fr_338fr_360fr] lg:grid-rows-[261px_201px]">
          <Link
            href="/gaming"
            className={cardClasses({
              glow: true,
              className: "group relative min-h-[300px] overflow-hidden p-5 lg:row-span-2 flex flex-col justify-between",
            })}
          >
            <Image
              src="/gaming-stations.webp"
              alt="Row of gaming PCs with glowing blue monitors"
              fill
              sizes="(max-width: 1023px) 100vw, 550px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" aria-hidden />
            <div className="relative">
              <BentoLabel icon={Gamepad2} tone="bg-ink/60 text-cyan">
                01 / Play
              </BentoLabel>
            </div>
            <div className="relative pr-14">
              <h3 className="font-display text-[28px] md:text-[35px] font-bold tracking-[-0.04em] text-fg">Gaming House</h3>
              <p className="mt-2 text-fg">High-end PCs and PS5.</p>
              <p className="font-mono text-[13px] text-cyan">Book by seat &amp; time</p>
            </div>
            <ArrowCircle className="absolute bottom-5 right-5" />
          </Link>

          <Link
            href="/seva"
            className={cardClasses({
              tone: "seva",
              glow: true,
              className: "group relative min-h-[240px] overflow-hidden p-5 lg:row-span-2 flex flex-col justify-between",
            })}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute right-6 top-6 lg:left-16 lg:right-auto lg:top-10 font-deva text-[110px] lg:text-[150px] leading-none text-saffron/25"
            >
              सेवा
            </span>
            <BentoLabel icon={IdCard} tone="bg-seva-tile text-saffron">
              02 / Get help
            </BentoLabel>
            <div className="relative mt-16 lg:mt-0 pr-14 lg:pr-0 lg:pb-14">
              <h3 className="font-display text-[28px] md:text-[35px] font-bold tracking-[-0.04em] text-fg">Online Seva</h3>
              <ul className="mt-3 space-y-1.5 text-seva-text-2">
                {SEVA_SERVICES.slice(0, 3).map((s) => (
                  <li key={s.id}>{s.name}</li>
                ))}
              </ul>
            </div>
            <ArrowCircle className="absolute bottom-5 right-5" />
          </Link>

          <Link
            href="/courses"
            className={cardClasses({ tone: "panel-2", glow: true, className: "group relative p-5 pb-20 lg:pb-5 flex flex-col" })}
          >
            <BentoLabel icon={Code} tone="bg-lime-tint text-lime">
              03 / Level up
            </BentoLabel>
            <h3 className="mt-6 lg:mt-12 font-display text-[28px] md:text-[30px] font-bold tracking-[-0.04em] text-fg">
              Skill Courses
            </h3>
            <p className="mt-2 max-w-[200px] pr-2 text-fg-2">Tally, MS Office, Python, Digital Marketing</p>
            <ArrowCircle className="absolute bottom-5 right-5" />
          </Link>

          <Link
            href="/support"
            className={cardClasses({ tone: "panel-2", glow: true, className: "group relative p-5 pb-20 lg:pb-5 flex flex-col" })}
          >
            <BentoLabel icon={Printer} tone="bg-ink/60 text-fg-2">
              04 / Everyday essentials
            </BentoLabel>
            <h3 className="mt-6 lg:mt-7 font-display text-[28px] md:text-[30px] font-bold tracking-[-0.04em] text-fg">
              Cyber Café
            </h3>
            <p className="mt-1 pr-14 text-fg-2">Internet, Print, Scan, Xerox</p>
            <ArrowCircle className="absolute bottom-5 right-5" />
          </Link>
        </div>
      </Container>

      {/* Booking preview */}
      <Container className="mt-16 md:mt-20 pb-12 md:pb-14">
        <SectionIntro
          index="02"
          label="Gaming slot booking"
          title={
            <>
              Pick your rig.<br className="md:hidden" /> Lock it in.
            </>
          }
        />
        <p className="mt-2 text-fg-2">Choose a day, claim a seat, and get in the game.</p>
        <div className="mt-7">
          <BookingPreview />
        </div>
      </Container>

      {/* Seva */}
      <section className="relative overflow-hidden border-y border-line bg-seva-bg py-10 md:py-14">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-4 top-2 font-deva text-[120px] md:text-[210px] leading-none text-saffron/[0.16]"
        >
          सेवा
        </span>
        <Container className="relative">
          <SectionIntro
            index="03"
            label="Online Seva"
            tone="saffron"
            title={
              <>
                Sarkari kaam,<br className="md:hidden" /> bina tension.
              </>
            }
          />
          <p className="mt-2 text-seva-text">Get friendly, in-person help with everyday government services.</p>
          <div className="mt-6 md:mt-10 grid gap-5 lg:grid-cols-[1fr_343px]">
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {SEVA_SERVICES.map((service) => {
                const Icon = SEVA_ICONS[service.id];
                return (
                  <li key={service.id}>
                    <Link
                      href="/seva"
                      className="group flex h-full min-h-[78px] md:min-h-[91px] flex-col justify-between gap-3 rounded-[12px] border border-seva-tile-line bg-seva-tile p-3 transition-[border-color,box-shadow] hover:border-saffron hover:shadow-[0_0_28px_-10px_rgba(255,138,31,0.6)]"
                    >
                      <span className="flex items-start justify-between text-saffron">
                        <Icon aria-hidden className="size-[18px]" strokeWidth={1.75} />
                        <span aria-hidden className="text-sm">↗</span>
                      </span>
                      <span className="text-[15px] font-bold leading-snug text-fg">{service.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="rounded-card border border-seva-check-line bg-seva-check p-4 md:p-5">
              <p className="font-mono text-xs uppercase text-saffron">Before you visit</p>
              <p className="mt-2 text-[20px] md:text-[22px] font-bold leading-tight text-seva-text-2">
                Bring your documents, we handle the rest
              </p>
              <ul className="mt-3 space-y-1.5 text-seva-text-2">
                {CHECKLIST.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-saffron" strokeWidth={2.25} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-10 text-seva-text">Not sure what you need? Ask at the counter.</p>
        </Container>
      </section>

      {/* Courses */}
      <Container className="pt-14 md:pt-16">
        <SectionIntro
          index="04"
          label="Computer skill school"
          title={
            <>
              Learn a skill.<br className="md:hidden" /> Get hired.
            </>
          }
          aside="Practical classes. Real skills. Start right in your neighbourhood."
        />
        <div className="mt-8 md:mt-10 grid gap-4 lg:grid-cols-3 lg:items-start">
          {featured.map(({ course, copy }, i) => {
            const popular = course.id === POPULAR_COURSE_ID;
            return (
              <article
                key={course.id}
                className={cardClasses({
                  tone: popular ? "lime" : "panel",
                  glow: !popular,
                  className: cx(
                    "flex flex-col p-5 md:p-6",
                    i === 0 && "lg:mt-6",
                    i === 1 && "lg:mt-10",
                    popular && "lg:mt-0 lg:min-h-[370px]",
                  ),
                })}
              >
                <div className="flex items-center justify-between gap-2">
                  <SectionLabel index={String(i + 1).padStart(2, "0")} tone={popular ? "lime" : "muted"}>
                    {copy?.category ?? "Course"}
                  </SectionLabel>
                  {popular ? (
                    <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-xs text-ink">✦ Most Popular</span>
                  ) : null}
                </div>
                <h3 className="mt-5 font-display text-[22px] md:text-[25px] font-bold tracking-[-0.04em] text-fg">
                  {course.name}
                </h3>
                <p className="mt-3 flex items-baseline gap-3 font-mono">
                  <span className="text-[28px] md:text-[31px] text-fg">₹{course.fee.toLocaleString("en-IN")}</span>
                  <span className="text-xs text-fg-2">/&nbsp;&nbsp;{course.duration}</span>
                </p>
                <hr className="my-4 border-line" />
                {copy ? (
                  <ul className="space-y-1 text-fg-2">
                    {copy.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-lime" strokeWidth={2.25} />
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-8 flex items-center justify-between gap-3 lg:mt-auto lg:pt-8">
                  <span
                    className={cx(
                      "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs",
                      popular ? "border-lime-edge bg-lime-tint text-lime" : "border-line text-muted",
                    )}
                  >
                    ◈ Certificate
                  </span>
                  <LinkButton href="/courses" arrow variant={popular ? "primary" : "outline"}>
                    Enroll Now
                  </LinkButton>
                </div>
              </article>
            );
          })}
        </div>
        {MORE_COURSES.length > 0 ? (
          <p className="mt-6 md:mt-12 font-mono text-[13px] text-fg-2">
            Also: {MORE_COURSES.map((c) => c.name).join(", ")} — ask at counter
          </p>
        ) : null}

        {/* Why us */}
        <ul className="mt-10 md:mt-14 grid rounded-card border border-line bg-panel px-4 md:grid-cols-4 md:px-0 md:py-5">
          {WHY_US.map((label, i) => (
            <li
              key={label}
              className={cx(
                "flex items-center gap-8 py-5 md:flex-col md:items-start md:gap-1 md:px-6 md:py-0",
                i > 0 && "border-t border-line md:border-t-0 md:border-l",
              )}
            >
              <span className="font-mono text-[26px] md:text-[32px] text-lime">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-lg font-bold text-fg">{label}</span>
            </li>
          ))}
        </ul>
      </Container>

      {/* Visit */}
      <Container className="grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_680px] lg:gap-12">
        <div>
          <SectionLabel index="05">Visit us</SectionLabel>
          <DisplayHeading className="mt-3 text-[34px] leading-[1.05] md:text-[50px]">
            Drop by.
            <br /> We&apos;re nearby.
          </DisplayHeading>
          <dl className="mt-8 space-y-4">
            {[
              { icon: MapPin, label: "Address", value: ADDRESS },
              { icon: Phone, label: "Phone", value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
              { icon: Clock, label: "Hours", value: `Daily · ${HOURS_RANGE}` },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="flex size-[33px] shrink-0 items-center justify-center rounded-lg border border-line bg-panel-2 text-lime">
                  <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                </span>
                <div>
                  <dt className="font-mono text-xs uppercase text-muted">{label}</dt>
                  <dd className="font-bold text-fg">
                    {href ? (
                      <a href={href} className="hover:text-lime">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <LinkButton href={whatsappLink()} variant="whatsapp" className="mt-8 gap-3">
            <WhatsAppIcon className="size-[18px]" />
            WhatsApp us
            <span aria-hidden className="ml-3">↗</span>
          </LinkButton>
          <p className="mt-4">
            <a
              href={JUSTDIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-[15px] text-fg-2 underline-offset-4 hover:text-lime hover:underline"
            >
              Find us on Justdial <span aria-hidden>↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
        </div>

        {(() => {
          const map = (
            <>
              <MapIllustration />
              <span className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full border border-line-strong bg-ink/70 font-mono text-xs text-fg-2">
                N
              </span>
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-[70%] flex-col items-center">
                <span className="flex size-[92px] items-center justify-center rounded-full border border-lime/40 bg-lime/10">
                  <MapPin aria-hidden className="size-11 fill-lime text-ink" strokeWidth={1.5} />
                </span>
                <span className="-mt-3 rounded-full border border-lime-edge bg-ink/80 px-8 py-1.5 font-mono text-xs uppercase text-lime">
                  Manish Cafe
                </span>
              </div>
              <span className="absolute bottom-3 left-3 rounded-full border border-line-strong bg-ink/80 px-3.5 py-1.5 font-mono text-xs uppercase text-fg-2">
                Neighbourhood map
              </span>
            </>
          );
          const classes = "relative block aspect-[680/390] max-md:aspect-[350/226] overflow-hidden rounded-card border border-line";
          return MAPS_URL ? (
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={classes} aria-label="Open in Google Maps">
              {map}
            </a>
          ) : (
            // TODO: set MAPS_URL in config/contact.ts to make this open Google Maps
            <div className={classes} role="img" aria-label="Map showing Manish Cafe in the neighbourhood">
              {map}
            </div>
          );
        })()}
      </Container>
    </div>
  );
}
