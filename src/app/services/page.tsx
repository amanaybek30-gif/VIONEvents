import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TicketCard from "@/components/TicketCard";

export const metadata: Metadata = {
  title: "Services — VION Events",
  description:
    "Event planning, branding, coordination, vendor management, AV, and marketing services from VION Events in Ethiopia.",
};

const SERVICES = [
  {
    title: "Event Planning",
    description:
      "We start with your vision, requirements, and budget, then build a customized service plan with clear timelines, milestones, and a detailed run-of-show for the day itself.",
    tags: ["Timelines", "Budgeting", "Run-of-show", "Site logistics"],
  },
  {
    title: "Event Branding",
    description:
      "Creative theme development and strategic concept design that gives your program a cohesive visual identity — from color and décor to signage and stage design.",
    tags: ["Theming", "Décor direction", "Signage"],
  },
  {
    title: "Professional Coordination",
    description:
      "Hands-on, on-the-ground coordination that manages timelines, vendors, and flow in real time — so every cue, entrance, and handoff happens exactly on schedule.",
    tags: ["Day-of lead", "Cue calling", "Flow management"],
  },
  {
    title: "Partnership & Stakeholder Management",
    description:
      "We coordinate between sponsors, institutions, and community partners, keeping every stakeholder aligned and informed from planning through post-event follow-up.",
    tags: ["Sponsor relations", "Institutional partners"],
  },
  {
    title: "Vendor Management",
    description:
      "Sourcing, briefing, contracting, and managing caterers, decorators, entertainers, and technical crews, so you deal with one point of contact instead of a dozen.",
    tags: ["Sourcing", "Contracts", "On-site oversight"],
  },
  {
    title: "AV & Technical Production",
    description:
      "State-of-the-art audio-visual equipment, professional lighting, and camera production, with technical crews who ensure crystal-clear sound and polished visuals.",
    tags: ["Sound", "Lighting", "Camera production"],
  },
  {
    title: "Event Marketing",
    description:
      "Promotional strategy and materials that build anticipation before your event and extend its story after — across print, digital, and on-site collateral.",
    tags: ["Promotion", "Collateral", "Social content"],
  },
  {
    title: "Catering & Cake Service",
    description:
      "We partner with trusted caterers and bakers to deliver exquisite culinary experiences and custom cake designs that delight and impress your guests.",
    tags: ["Catering", "Custom cakes", "Menu planning"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Full-service capability, booked one ticket at a time."
        description="From first concept to the last guest out the door — pick a single service or hand us the whole program."
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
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
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[var(--burgundy)] text-[var(--paper)] text-center">
        <Reveal>
          <p className="eyebrow text-[var(--paper)]/70 mb-5">Every Event Is Unique</p>
          <h2 className="font-display text-3xl sm:text-4xl max-w-xl mx-auto leading-tight">
            So is our approach. Contact us for a plan built around your
            event.
          </h2>
          <Link href="/contact" className="btn btn-gold mt-10">
            Get a Personalized Quote
          </Link>
        </Reveal>
      </section>
    </>
  );
}
