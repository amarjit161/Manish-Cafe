"use client";

import { useMemo, useState } from "react";
import {
  Check,
  Clock,
  CreditCard,
  FileText,
  Gamepad2,
  GraduationCap,
  Lock,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Search,
  type LucideIcon,
} from "lucide-react";
import { HOURS_RANGE, PHONE_TEL, whatsappLink } from "@/config/contact";
import { Button, LinkButton } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { cx } from "@/components/ui/cx";
import { Input, Select, Textarea } from "@/components/ui/input";
import { DisplayHeading, SectionLabel } from "@/components/ui/section-label";

type Category = "gaming" | "seva" | "courses" | "payments";

const CATEGORIES: { id: Category; label: string; icon: LucideIcon; tone: string }[] = [
  { id: "gaming", label: "Gaming Booking", icon: Gamepad2, tone: "text-cyan" },
  { id: "seva", label: "Seva Status", icon: FileText, tone: "text-saffron" },
  { id: "courses", label: "Courses", icon: GraduationCap, tone: "text-fg-2" },
  { id: "payments", label: "Payments", icon: CreditCard, tone: "text-fg-2" },
];

// PLACEHOLDER answers: please check them against how the café really works.
const FAQS: { q: string; a: string; category: Category }[] = [
  {
    q: "How do I book a gaming slot?",
    a: "Choose a date, pick an available PC or PS5 seat, then select a time. Review your selection before confirming.",
    category: "gaming",
  },
  {
    q: "Can I change or cancel a gaming booking?",
    a: "Call or WhatsApp the café with your name and booking time and we'll help you change or cancel it.",
    category: "gaming",
  },
  {
    q: "What should I bring for my Seva appointment?",
    a: "Bring your original ID with photocopies, proof of address if the service needs it, and the mobile phone linked to your documents for OTPs.",
    category: "seva",
  },
  {
    q: "Where do I find my Seva request ID?",
    a: "It's printed on the Seva receipt you get at the counter. Keep it handy when you ask about your request.",
    category: "seva",
  },
  {
    q: "How do I enrol in a course?",
    a: "Open Skill Courses, pick a course and send an enquiry. Our team will call you with batch timings and fee details.",
    category: "courses",
  },
  {
    q: "What payment methods are accepted?",
    a: "Ask at the counter for the payment options currently accepted.",
    category: "payments",
  },
];

const TOPICS = ["Gaming booking", "Seva request", "Courses", "Payments", "Something else"];

const TIMELINE = [
  { label: "Submitted", state: "done" },
  { label: "Processing", state: "active" },
  { label: "Ready for pickup", state: "todo" },
] as const;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SevaTracker() {
  const [requestId, setRequestId] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  // TODO: connect backend: there is no public endpoint to look up a Seva
  // request by ID yet. Until there is, point people to WhatsApp / the counter.
  function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    setMessage(
      requestId.trim()
        ? "Online tracking is coming soon. WhatsApp us your request ID and we'll tell you its status."
        : "Enter the request ID from your Seva receipt.",
    );
  }

  return (
    <Card as="section" id="track" className="scroll-mt-28 p-5 md:p-[30px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <SectionLabel index="01" tone="muted">
            Online Seva
          </SectionLabel>
          <DisplayHeading className="mt-3 text-[26px] leading-[1.15] md:text-[38px]">Track your Seva request</DisplayHeading>
          <p className="mt-3 text-fg-2">Enter the request ID from your Seva receipt.</p>
        </div>
        <span
          aria-hidden
          className="hidden md:flex h-[62px] shrink-0 items-center rounded-xl border border-seva-check-line bg-seva-check px-5 font-deva text-[34px] text-saffron"
        >
          सेवा
        </span>
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_minmax(0,624px)] lg:items-end lg:gap-[76px]">
        <form onSubmit={handleTrack} noValidate className="space-y-3">
          <div className="flex items-end gap-2">
            <Input
              id="seva-request-id"
              name="requestId"
              label="Request ID"
              placeholder="SEVA-0248"
              value={requestId}
              onChange={(e) => setRequestId(e.target.value)}
              className="font-mono uppercase"
              wrapperClassName="flex-1"
              autoComplete="off"
            />
            <Button type="submit" variant="saffron-outline" size="lg" className="max-md:px-3">
              Track request
            </Button>
          </div>
          {message ? (
            <p role="status" className="text-sm text-seva-text">
              {message}{" "}
              {requestId.trim() ? (
                <a
                  href={whatsappLink(`Hi, what's the status of my Seva request ${requestId.trim().toUpperCase()}?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-saffron underline-offset-4 hover:underline"
                >
                  Ask on WhatsApp ↗
                </a>
              ) : null}
            </p>
          ) : null}
        </form>

        <div className="rounded-xl border border-seva-check-line bg-seva-check px-3 py-4 md:px-5 md:py-6">
          <p className="font-mono text-xs uppercase text-seva-text">Example status · SEVA-0248</p>
          <ol className="mt-4 grid grid-cols-3 gap-2">
            {TIMELINE.map((step, i) => (
              <li key={step.label} className="relative">
                <div className="flex items-center">
                  <span
                    className={cx(
                      "flex size-[30px] shrink-0 items-center justify-center rounded-full border",
                      step.state === "done" && "border-saffron/60 bg-saffron/10 text-saffron",
                      step.state === "active" && "border-saffron bg-saffron text-ink",
                      step.state === "todo" && "border-line-strong bg-panel-2 text-fg-2",
                    )}
                  >
                    {step.state === "done" ? <Check className="size-4" strokeWidth={2.25} /> : null}
                    {step.state === "active" ? <Clock className="size-4" strokeWidth={2.25} /> : null}
                    {step.state === "todo" ? <Lock className="size-3.5" strokeWidth={2} /> : null}
                  </span>
                  {i < TIMELINE.length - 1 ? <span className="mx-2 h-px flex-1 bg-seva-check-line" aria-hidden /> : null}
                </div>
                <p
                  className={cx(
                    "mt-3 text-[15px] md:text-base font-bold leading-tight",
                    step.state === "done" && "text-fg",
                    step.state === "active" && "text-saffron",
                    step.state === "todo" && "text-fg-2",
                  )}
                >
                  {step.label}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Card>
  );
}

function ContactCard() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Opens WhatsApp with the message pre-filled. Nothing is saved on the server.
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) {
      setError("Please type a message.");
      return;
    }
    setError(null);
    const details = [
      name.trim() ? `Name: ${name.trim()}` : null,
      mobile.trim() ? `Mobile: +91 ${mobile.trim()}` : null,
      topic ? `Topic: ${topic}` : null,
    ].filter((line): line is string => line !== null);
    const text = ["Hi Manish Cafe!", ...details, "", message.trim()].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <Card as="section" id="contact" className="scroll-mt-28 grid gap-8 p-5 md:p-[30px] lg:grid-cols-[1fr_795px] lg:gap-10">
      <div>
        <SectionLabel index="03" tone="muted">
          Get in touch
        </SectionLabel>
        <DisplayHeading className="mt-3 text-[30px] md:text-[40px] leading-[1.1]">Talk to us</DisplayHeading>
        <p className="mt-3 max-w-[340px] text-fg-2">Send the café a message, or reach us directly during opening hours.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <LinkButton href={whatsappLink()} variant="whatsapp" size="lg" className="gap-2.5">
            <WhatsAppIcon className="size-[18px]" /> WhatsApp
          </LinkButton>
          <LinkButton href={`tel:${PHONE_TEL}`} variant="outline" size="lg" className="gap-2.5">
            <Phone aria-hidden className="size-[18px]" strokeWidth={1.75} /> Call
          </LinkButton>
        </div>
        <p className="mt-5 flex items-center gap-2 text-fg-2">
          <Clock aria-hidden className="size-[18px]" strokeWidth={1.75} /> Daily · {HOURS_RANGE}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            id="contact-name"
            name="name"
            label="Name"
            placeholder="Your name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            id="contact-mobile"
            name="mobile"
            type="tel"
            label="Mobile"
            prefix="+91"
            placeholder="XXXXX XXXXX"
            autoComplete="tel-national"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>
        <Select id="contact-topic" name="topic" label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="" disabled>
            Choose a topic
          </option>
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
        <Textarea
          id="contact-message"
          name="message"
          label="Message"
          placeholder="How can we help?"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={error ? true : undefined}
          className={error ? "border-danger" : undefined}
        />
        {error ? (
          <p role="alert" className="text-sm text-danger-text">
            {error}
          </p>
        ) : null}
        <Button type="submit" arrow block size="lg">
          Send message
        </Button>
        <p className="text-center text-sm text-muted">Opens WhatsApp with your message ready to send.</p>
      </form>
    </Card>
  );
}

export function SupportContent() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const visibleFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.map((faq, index) => ({ ...faq, index })).filter(
      (faq) =>
        (!category || faq.category === category) &&
        (!q || faq.q.toLowerCase().includes(q) || faq.a.toLowerCase().includes(q)),
    );
  }, [query, category]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setCategory(null);
    if (visibleFaqs[0]) setOpenIndex(visibleFaqs[0].index);
    scrollToId("faq");
  }

  function pickCategory(id: Category) {
    if (id === "seva") {
      scrollToId("track");
      return;
    }
    setQuery("");
    setCategory((current) => (current === id ? null : id));
    const first = FAQS.findIndex((f) => f.category === id);
    if (first >= 0) setOpenIndex(first);
    scrollToId("faq");
  }

  return (
    <div className="theme-dark overflow-x-clip pb-16 md:pb-24">
      {/* Intro */}
      <Container className="grid gap-8 pt-8 md:pt-16 lg:grid-cols-[1fr_355px] lg:gap-[105px]">
        <div>
          <SectionLabel tone="muted">Support / Manish Cafe</SectionLabel>
          <DisplayHeading as="h1" className="mt-3 text-[40px] leading-[1.05] md:text-[64px] md:leading-[1.1]">
            How can we help?
          </DisplayHeading>
          <p className="mt-3 text-fg-2 md:text-[17px]">
            Find answers, track a Seva request, or get in touch with the café.
          </p>

          <form role="search" onSubmit={handleSearch} className="relative mt-7 max-w-[820px]">
            <label htmlFor="help-search" className="sr-only">
              Search help topics
            </label>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-lime" strokeWidth={2} />
            <input
              id="help-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help topics"
              className="h-14 md:h-16 w-full rounded-[14px] border border-line-strong bg-panel-2 pl-12 pr-16 md:pr-32 text-base text-fg outline-none placeholder:text-muted focus:border-lime"
            />
            <Button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 max-md:hidden">
              Search
            </Button>
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1.5 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-[10px] border border-lime-edge bg-lime-tint text-lime md:hidden"
            >
              ↗
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map(({ id, label, icon: Icon, tone }) => {
              const active = category === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => pickCategory(id)}
                  aria-pressed={id === "seva" ? undefined : active}
                  className={cx(
                    "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-base font-bold transition-colors",
                    id === "seva"
                      ? "border-saffron/70 bg-seva-check text-saffron hover:border-saffron"
                      : active
                        ? "border-lime bg-lime-chip text-lime"
                        : "border-line bg-panel text-fg hover:border-line-strong",
                  )}
                >
                  <Icon aria-hidden className={cx("size-4", id === "seva" ? "text-saffron" : tone)} strokeWidth={1.75} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <Card className="hidden lg:block self-start mt-6 p-6">
          <p className="flex items-center gap-3 font-mono text-xs uppercase text-fg-2">
            <span className="flex size-[34px] items-center justify-center rounded-lg border border-lime-edge bg-lime-tint text-lime">
              <MessageSquare aria-hidden className="size-4" strokeWidth={1.75} />
            </span>
            Neighbourhood help desk
          </p>
          <p className="mt-8 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.05em] text-fg">
            Real people.
            <br /> Local help.
          </p>
          <hr className="my-5 border-line" />
          <p className="flex items-center gap-2 text-fg-2">
            <Clock aria-hidden className="size-4 text-lime" strokeWidth={2} /> Daily · {HOURS_RANGE}
          </p>
        </Card>
      </Container>

      <Container className="mt-12 md:mt-14">
        <SevaTracker />
      </Container>

      {/* FAQ */}
      <Container className="mt-14 md:mt-20">
        <section id="faq" className="scroll-mt-28 grid gap-6 lg:grid-cols-[340px_1fr] lg:gap-10">
          <div>
            <SectionLabel index="02" tone="muted">
              Quick answers
            </SectionLabel>
            <DisplayHeading className="mt-3 text-[30px] leading-[1.15] md:text-[38px]">Frequently asked questions</DisplayHeading>
            <p className="mt-3 text-fg-2">Start here for the questions we hear most often.</p>
            {category || query ? (
              <button
                type="button"
                onClick={() => {
                  setCategory(null);
                  setQuery("");
                }}
                className="mt-4 min-h-11 font-bold text-lime hover:underline underline-offset-4"
              >
                Show all questions
              </button>
            ) : null}
          </div>

          <ul className="space-y-2.5">
            {visibleFaqs.length === 0 ? (
              <li className="rounded-[14px] border border-line bg-panel px-5 py-5 text-fg-2">
                No answers match “{query}”. Try another word, or message us below.
              </li>
            ) : null}
            {visibleFaqs.map((faq) => {
              const open = openIndex === faq.index;
              const panelId = `faq-panel-${faq.index}`;
              return (
                <li key={faq.q} className={cx("rounded-[14px] border bg-panel", open ? "border-line-strong" : "border-line")}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : faq.index)}
                      aria-expanded={open}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 px-4 py-3 md:px-5 md:py-3.5 text-left text-base md:text-[17px] font-bold text-fg"
                    >
                      {faq.q}
                      <span
                        aria-hidden
                        className={cx(
                          "flex size-11 md:size-[34px] shrink-0 items-center justify-center rounded-lg border",
                          open ? "border-lime-edge bg-lime-tint text-lime" : "border-line-strong bg-panel-2 text-fg-2",
                        )}
                      >
                        {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
                      </span>
                    </button>
                  </h3>
                  <div id={panelId} hidden={!open} className="px-4 pb-4 md:px-5 md:pb-5 text-fg-2">
                    {faq.a}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </Container>

      <Container className="mt-14 md:mt-[70px]">
        <ContactCard />
      </Container>
    </div>
  );
}
