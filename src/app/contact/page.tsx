import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — VION Events",
  description:
    "Tell VION Events about your event vision and get a personalized proposal within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your event vision."
        description="We'll get back to you within 24 hours with a detailed, personalized proposal."
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-[1fr_1.4fr] gap-12">
          <div className="space-y-6">
            <Reveal>
              <div className="ticket p-8">
                <p className="serial mb-4">LOC. ADD-01</p>
                <h3 className="font-display text-xl mb-2">Addis Ababa</h3>
                <p className="text-sm text-[var(--ink)]/70">Main office</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="ticket p-8">
                <p className="serial mb-4">LOC. HAW-02</p>
                <h3 className="font-display text-xl mb-2">Hawassa</h3>
                <p className="text-sm text-[var(--ink)]/70">
                  Southern Nations region
                </p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="ticket p-8">
                <p className="serial mb-4">REACH US</p>
                <ul className="text-sm text-[var(--ink)]/75 space-y-2">
                  <li>
                    <a href="mailto:hello@vionevents.com" className="hover:text-[var(--burgundy)]">
                      hello@vionevents.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+251900000000" className="hover:text-[var(--burgundy)]">
                      +251 90 000 0000
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
