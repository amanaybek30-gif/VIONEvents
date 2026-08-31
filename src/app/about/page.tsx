import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About — VION Events",
  description:
    "VION Events is a creative event management company operating in Addis Ababa and Hawassa, Ethiopia.",
};

const VALUES = [
  {
    title: "Creativity",
    copy: "Every event starts from a blank page. We bring fresh concepts and artistic detail so your program feels designed, not templated.",
  },
  {
    title: "Precision",
    copy: "Timelines, vendors, and run-of-show are managed down to the minute, so nothing is left to chance on the day itself.",
  },
  {
    title: "Partnership",
    copy: "We work alongside your team and stakeholders as one unit, listening first and adapting as your vision develops.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VION Events"
        title="We treat every program like it's the only one that matters."
        description="A creative event management company operating in Addis Ababa and Hawassa, Ethiopia."
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-2 gap-16">
          <Reveal>
            <p className="eyebrow text-[var(--burgundy)] mb-5">Our Story</p>
            <h2 className="font-display text-3xl leading-tight mb-6">
              Built around one question: what does this room need to feel
              right?
            </h2>
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-[var(--ink)]/75 leading-relaxed">
            <p>
              VION Events plans and coordinates corporate programs,
              graduations, and social celebrations across Addis Ababa and
              Hawassa. We plan, design, and coordinate every project with the
              same starting point — understanding your vision, your
              requirements, and your budget — before a single vendor is
              booked.
            </p>
            <p>
              From there, our team develops detailed plans, timelines, and
              creative concepts tailored to your event goals, then manages
              every aspect of delivery with precision, so the day itself runs
              exactly as designed.
            </p>
            <p>
              We commit to the highest standards of quality, professionalism,
              and precision in everything we do — whether that&apos;s an
              intimate graduation lunch or a multi-day corporate conference.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[var(--paper-dim)]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="max-w-xl mb-16">
            <p className="eyebrow text-[var(--burgundy)] mb-5">What Guides Us</p>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight">
              Three principles, held the same way on every project.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-10">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 100}>
                <div className="rule-dash pt-6">
                  <h3 className="font-display text-2xl mb-3">{value.title}</h3>
                  <p className="text-sm text-[var(--ink)]/70 leading-relaxed">
                    {value.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[var(--ink)] text-[var(--paper)]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="ticket ticket-dark p-8 h-full">
              <p className="serial mb-4">LOC. ADD-01</p>
              <h3 className="font-display text-2xl mb-3">Addis Ababa</h3>
              <p className="text-sm opacity-75 leading-relaxed">
                Our main office, serving the capital and surrounding areas
                with full-scope event management, from concept through
                delivery.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="ticket ticket-dark p-8 h-full">
              <p className="serial mb-4">LOC. HAW-02</p>
              <h3 className="font-display text-2xl mb-3">Hawassa</h3>
              <p className="text-sm opacity-75 leading-relaxed">
                Serving the lakeside city and the Southern Nations region with
                personalized planning, built on strong local partnerships.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32 text-center">
        <Reveal>
          <p className="eyebrow text-[var(--burgundy)] mb-5">Ready When You Are</p>
          <h2 className="font-display text-3xl sm:text-4xl max-w-xl mx-auto leading-tight">
            Contact us today to discuss your vision.
          </h2>
          <Link href="/contact" className="btn btn-gold mt-10">
            Get in Touch
          </Link>
        </Reveal>
      </section>
    </>
  );
}
