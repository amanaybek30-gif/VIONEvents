import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TicketCard from "@/components/TicketCard";

export const metadata: Metadata = {
  title: "Events — VION Events",
  description:
    "Recent corporate programs, graduations, and community events produced by VION Events across Addis Ababa and Hawassa.",
};

const EVENTS = [
  {
    index: "G01",
    title: "Graduation Ceremony",
    location: "Addis Ababa",
    description:
      "A memorable graduation celebration featuring elegant ceremony coordination, professional event management, and joyful celebration for this milestone achievement.",
    tags: ["Event Planning", "Event Branding", "Professional Coordination"],
  },
  {
    index: "G02",
    title: "University Graduation Program",
    location: "Addis Ababa",
    description:
      "Professional graduation event coordination featuring elegant ceremony setup, stage design, catering and cake service, and memorable moments for graduates and their families.",
    tags: [
      "Full Event Coordination",
      "Stage Setup",
      "Catering & Cake",
      "Camera Production",
    ],
  },
  {
    index: "C01",
    title: "Community Blood Drive & Bazaar",
    location: "Sidama Cultural Hall, Hawassa",
    description:
      "Hosted by Hawassa Regional Blood Bank in collaboration with VION Events and the Ethiopian Red Cross. The program featured a bazaar, a documentary screening, games and engaging activities, and on-site blood donation stations.",
    tags: [
      "Partnership & Stakeholder Mgmt",
      "Vendor Management",
      "Program Lead",
      "Audio Management",
    ],
  },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Recent Work"
        title="A record of the rooms we've helped build."
        description="Corporate programs, graduations, and community events across Addis Ababa and Hawassa."
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 space-y-6">
          {EVENTS.map((event, i) => (
            <Reveal key={event.index} delay={i * 60}>
              <TicketCard
                index={event.index}
                title={`${event.title} — ${event.location}`}
                description={event.description}
                tags={event.tags}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[var(--ink)] text-[var(--paper)] text-center">
        <Reveal>
          <p className="eyebrow text-[var(--gold)] mb-5">Your Event, Next</p>
          <h2 className="font-display text-3xl sm:text-4xl max-w-xl mx-auto leading-tight">
            Reach out and let&apos;s bring your vision to life.
          </h2>
          <p className="mt-6 max-w-lg mx-auto text-[var(--paper)]/70">
            Our team is ready to turn your ideas into an extraordinary,
            well-run experience.
          </p>
          <Link href="/contact" className="btn btn-gold mt-10">
            Start Planning
          </Link>
        </Reveal>
      </section>
    </>
  );
}
