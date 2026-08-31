import Link from "next/link";
import Reveal from "@/components/Reveal";
import TicketCard from "@/components/TicketCard";

const MARQUEE_ITEMS = [
  "ADDIS ABABA",
  "HAWASSA",
  "CORPORATE PROGRAMS",
  "GRADUATIONS",
  "SOCIAL EVENTS",
  "BRAND EXPERIENCES",
];

const SERVICES = [
  {
    title: "Event Planning",
    description:
      "End-to-end planning from first concept to final run-of-show, built around your goals, guests, and budget.",
    tags: ["Timelines", "Budgeting", "Logistics"],
  },
  {
    title: "Event Branding",
    description:
      "Cohesive visual concepts, theming, and décor direction so every touchpoint feels intentional and on-brand.",
    tags: ["Theming", "Décor", "Identity"],
  },
  {
    title: "Professional Coordination",
    description:
      "On-the-ground coordination that keeps every moving part, and every person, moving in sync on event day.",
    tags: ["Run-of-show", "Day-of lead"],
  },
  {
    title: "Vendor & Stakeholder Management",
    description:
      "We source, brief, and manage vendors and partners, and keep stakeholders aligned from kickoff to close.",
    tags: ["Vendors", "Partnerships"],
  },
  {
    title: "AV & Production",
    description:
      "Sound, lighting, staging, and camera production tuned to the room, so every speech and moment lands clearly.",
    tags: ["Sound", "Lighting", "Camera"],
  },
  {
    title: "Event Marketing",
    description:
      "Promotion and materials that build anticipation before doors open, and carry the story after they close.",
    tags: ["Promotion", "Collateral"],
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-[var(--ink)] text-[var(--paper)] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--paper) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 md:px-10 pt-24 pb-28 md:pt-32 md:pb-36">
          <p className="eyebrow text-[var(--gold)] mb-6">
            Event Management · Addis Ababa &amp; Hawassa
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-[5.5rem] leading-[0.98] max-w-4xl">
            Every event is a{" "}
            <span className="italic text-[var(--gold)]">program</span>,
            <br />
            we write it in full.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-[var(--paper)]/70">
            VION Events plans, designs, and coordinates corporate programs,
            graduations, and curated social celebrations across Ethiopia —
            with fresh ideas and precise execution in every detail.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn btn-gold">
              Get a Personalized Quote
            </Link>
            <Link href="/events" className="btn btn-outline-light">
              View Our Work
            </Link>
          </div>

          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl rule-dash pt-10" style={{ ["--line" as string]: "var(--line-on-ink)" }}>
            {[
              ["24 hr", "Proposal turnaround"],
              ["2", "Cities served"],
              ["100%", "Custom-built plans"],
              ["1", "Point of contact"],
            ].map(([stat, label]) => (
              <div key={label}>
                <p className="font-display text-3xl text-[var(--gold)]">{stat}</p>
                <p className="text-xs text-[var(--paper)]/60 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-[var(--gold)] text-[var(--ink)] py-3 overflow-hidden border-y border-[var(--ink)]/10">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="eyebrow px-6 whitespace-nowrap flex items-center gap-6">
              {item} <span aria-hidden>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT / INTRO */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-2 gap-16 items-start">
          <Reveal>
            <p className="eyebrow text-[var(--burgundy)] mb-5">Who We Are</p>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight">
              A creative event management company built on curiosity and
              craft.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-[var(--ink)]/75 leading-relaxed">
              We operate across Addis Ababa and Hawassa, planning, designing,
              and coordinating corporate programs, private events,
              graduations and birthdays, and curated social occasions. We
              bring fresh ideas and artistic detail to every project, so no
              two events ever feel the same.
            </p>
            <p className="mt-5 text-[var(--ink)]/75 leading-relaxed">
              Every engagement is held to the same standard: quality,
              professionalism, and precision, from the first planning call to
              the last guest out the door.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex eyebrow text-[var(--burgundy)] items-center gap-2 group"
            >
              More about VION
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32 bg-[var(--paper-dim)]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-xl mb-16">
            <p className="eyebrow text-[var(--burgundy)] mb-5">What We Do</p>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight">
              Full-service capability, presented one ticket at a time.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={(i % 2) * 80}>
                <TicketCard
                  index={String(i + 1).padStart(2, "0")}
                  title={service.title}
                  description={service.description}
                  tags={service.tags}
                />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Link href="/services" className="btn btn-outline">
              See Full Service List
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-xl mb-16">
            <p className="eyebrow text-[var(--burgundy)] mb-5">How We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight">
              Three stages. One point of contact throughout.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                step: "01",
                title: "Understand",
                copy: "We start by understanding your vision, requirements, and budget, then shape a customized service plan around them.",
              },
              {
                step: "02",
                title: "Design",
                copy: "Our team develops detailed timelines, creative concepts, and vendor plans tailored to your specific event goals.",
              },
              {
                step: "03",
                title: "Deliver",
                copy: "We manage every aspect on the ground, ensuring flawless delivery and a genuinely memorable experience for your guests.",
              },
            ].map((item, i) => (
              <Reveal key={item.step} delay={i * 100}>
                <div className="relative pl-8 border-l border-[var(--line)]">
                  <p className="font-mono text-sm text-[var(--gold)] mb-3">
                    {item.step}
                  </p>
                  <h3 className="font-display text-2xl mb-3">{item.title}</h3>
                  <p className="text-[var(--ink)]/70 text-sm leading-relaxed">
                    {item.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="py-24 md:py-32 bg-[var(--ink)] text-[var(--paper)]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-xl mb-16">
            <p className="eyebrow text-[var(--gold)] mb-5">Recent Work</p>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight">
              Two programs, two very different rooms.
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            <Reveal>
              <TicketCard
                dark
                index="G01"
                title="Graduation Ceremony, Addis Ababa"
                description="A memorable graduation celebration featuring elegant ceremony coordination, stage setup, catering and cake service, audio management, and camera production for graduates and their families."
                tags={["Full Coordination", "Stage Setup", "AV", "Catering"]}
              />
            </Reveal>
            <Reveal delay={100}>
              <TicketCard
                dark
                index="C02"
                title="Community Blood Drive, Hawassa"
                description="Hosted by Hawassa Regional Blood Bank in collaboration with VION Events and the Ethiopian Red Cross. Featured a bazaar, documentary screening, games, and donation stations at Sidama Cultural Hall."
                tags={["Partnership Mgmt", "Program Lead", "Vendor Mgmt"]}
              />
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <Link href="/events" className="btn btn-outline-light">
              View All Events
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="ticket p-8 h-full">
              <p className="serial mb-4">LOC. ADD-01</p>
              <h3 className="font-display text-2xl mb-3">Addis Ababa</h3>
              <p className="text-[var(--ink)]/70 text-sm leading-relaxed">
                Our main office, serving the capital and surrounding areas
                with comprehensive event management services — from
                corporate conferences to private celebrations.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="ticket p-8 h-full">
              <p className="serial mb-4">LOC. HAW-02</p>
              <h3 className="font-display text-2xl mb-3">Hawassa</h3>
              <p className="text-[var(--ink)]/70 text-sm leading-relaxed">
                Serving the lakeside city and the wider Southern Nations
                region with personalized event solutions, built on local
                partnerships and local know-how.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[var(--burgundy)] text-[var(--paper)]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 text-center">
          <Reveal>
            <p className="eyebrow text-[var(--paper)]/70 mb-5">Let&apos;s Talk</p>
            <h2 className="font-display text-4xl sm:text-5xl max-w-2xl mx-auto leading-tight">
              Tell us about your event vision.
            </h2>
            <p className="mt-6 max-w-lg mx-auto text-[var(--paper)]/75">
              We&apos;ll get back to you within 24 hours with a personalized
              proposal built around your goals and budget.
            </p>
            <Link href="/contact" className="btn btn-gold mt-10">
              Start Your Quote
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
