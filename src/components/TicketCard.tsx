import type { ReactNode } from "react";

export default function TicketCard({
  index,
  title,
  description,
  tags,
  dark = false,
  children,
}: {
  index: string;
  title: string;
  description: string;
  tags?: string[];
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`ticket flex ${dark ? "ticket-dark" : ""}`}>
      <div className="ticket-stub w-16 sm:w-20 shrink-0 flex items-center justify-center py-6">
        <span
          className="serial whitespace-nowrap"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
          }}
        >
          NO. {index}
        </span>
        <span className="ticket-notch top" />
        <span className="ticket-notch bottom" />
      </div>
      <div className="flex-1 p-6 sm:p-8">
        <h3 className="font-display text-2xl mb-3">{title}</h3>
        <p className={`text-sm leading-relaxed ${dark ? "opacity-80" : "opacity-75"}`}>
          {description}
        </p>
        {tags && tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {tags.map((tag) => (
              <li key={tag} className="eyebrow opacity-60 text-[0.65rem]">
                {tag}
              </li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </div>
  );
}
