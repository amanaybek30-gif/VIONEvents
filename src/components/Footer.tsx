import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gold)] text-[var(--gold)]">
              <span className="font-display italic text-lg">V</span>
            </span>
            <span className="font-display text-xl">
              VION <span className="text-[var(--gold)]">Events</span>
            </span>
          </div>
          <p className="text-[var(--paper)]/70 max-w-sm">
            A creative event management company operating in Addis Ababa and
            Hawassa — planning, designing, and coordinating corporate
            programs, private events, graduations, and curated social
            celebrations.
          </p>
          <div className="flex gap-4 mt-6">
            {["Instagram", "LinkedIn", "Telegram"].map((s) => (
              <span
                key={s}
                className="eyebrow text-[var(--paper)]/50 border border-[var(--line-on-ink)] px-3 py-2"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow text-[var(--gold)] mb-5">Navigate</p>
          <ul className="space-y-3 text-[var(--paper)]/75">
            <li><Link href="/" className="hover:text-[var(--gold)]">Home</Link></li>
            <li><Link href="/about" className="hover:text-[var(--gold)]">About</Link></li>
            <li><Link href="/services" className="hover:text-[var(--gold)]">Services</Link></li>
            <li><Link href="/events" className="hover:text-[var(--gold)]">Events</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--gold)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-[var(--gold)] mb-5">Reach Us</p>
          <ul className="space-y-3 text-[var(--paper)]/75">
            <li>Addis Ababa, Ethiopia</li>
            <li>Hawassa, Ethiopia</li>
            <li>
              <a href="mailto:hello@vionevents.com" className="hover:text-[var(--gold)]">
                hello@vionevents.com
              </a>
            </li>
            <li>
              <a href="tel:+251900000000" className="hover:text-[var(--gold)]">
                +251 90 000 0000
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="rule-dash" style={{ ["--line" as string]: "var(--line-on-ink)" }}>
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[var(--paper)]/50 font-mono">
          <p>© {new Date().getFullYear()} VION Events. All rights reserved.</p>
          <p>Addis Ababa · Hawassa</p>
        </div>
      </div>
    </footer>
  );
}
