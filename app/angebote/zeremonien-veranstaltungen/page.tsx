import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import BuddhistEventCard from "@/components/offers/BuddhistEventCard";
import Container from "@/components/ui/Container";
import {
  buddhistEvents,
  getPastBuddhistEvents,
  isBuddhistEventPast,
} from "@/data/buddhistEvents";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Buddhistische Angebote",
  description:
    "Buddhistische Feiertage, Bucha Khao Phra, Gedenktage und Tempelveranstaltungen an unseren Standorten in Deutschland.",
};

const sections = [
  {
    id: "monthly",
    title: "Monatliche Zeremonien",
    description:
      "Regelmäßige gemeinsame Praxis mit Menschen in Tempeln und Meditationszentren auf der ganzen Welt.",
  },
  {
    id: "buddhist-holiday",
    title: "Buddhistische Feiertage",
    description:
      "Bedeutende Tage im buddhistischen Jahreskreis mit Meditation, Rezitation und gemeinschaftlicher Praxis.",
  },
  {
    id: "teacher-day",
    title: "Gedenk- und Meistertage",
    description:
      "Tage des dankbaren Erinnerns an bedeutende Lehrerinnen und Lehrer der Dhammakaya-Tradition.",
  },
  {
    id: "temple-festival",
    title: "Tempelfeste und besondere Zeremonien",
    description:
      "Kulturelle Feste, Ehrungszeremonien und besondere jährliche Veranstaltungen der Tempelgemeinschaften.",
  },
] as const;

export default function BuddhistOffersPage() {
  const pastEvents = getPastBuddhistEvents();

  return (
    <div className="bg-[#F7F4ED]">
      <section className="border-b border-[#E5DED0] bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <Link
            href={routes.offers}
            className="inline-flex items-center gap-2 font-medium text-[#153B36]"
          >
            <ArrowLeft className="h-4 w-4" />
            Zurück zu allen Angeboten
          </Link>

          <div className="mt-10 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#9A7644]">
              Buddhistische Angebote
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.025em] text-[#153B36] sm:text-6xl lg:text-7xl">
              Buddhistische Tradition gemeinsam erleben
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">
              Entdecken Sie buddhistische Feiertage, Bucha Khao Phra,
              Gedenktage und Tempelveranstaltungen. Wenn eine Anmeldung möglich
              ist, wählen Sie anschließend den Tempel in Ihrer Nähe aus.
            </p>
          </div>
        </Container>
      </section>

      {sections.map((section) => {
        const events = buddhistEvents.filter(
          (event) =>
            event.category === section.id && !isBuddhistEventPast(event),
        );

        return (
          <section
            key={section.id}
            id={section.id}
            className="border-b border-[#E5DED0] py-16 sm:py-20 lg:py-24"
          >
            <Container>
              <div className="max-w-3xl">
                <h2 className="font-serif text-4xl leading-tight text-[#153B36] sm:text-5xl">
                  {section.title}
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">
                  {section.description}
                </p>
              </div>

              {events.length > 0 ? (
                <div className="mt-10 grid gap-7 lg:grid-cols-2">
                  {events.map((event) => (
                    <BuddhistEventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <p className="mt-10 rounded-[28px] border border-[#E1DDD3] bg-white p-7 leading-7 text-slate-600 sm:p-8">
                  Zurzeit ist kein kommender Termin veröffentlicht. Neue Termine
                  werden hier ergänzt, sobald sie feststehen.
                </p>
              )}
            </Container>
          </section>
        );
      })}

      {pastEvents.length > 0 ? (
        <section
          id="vergangene-veranstaltungen"
          aria-labelledby="past-events-heading"
          className="bg-white py-16 sm:py-20 lg:py-24"
        >
          <Container>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#9A7644]">
                Rückblick
              </p>
              <h2
                id="past-events-heading"
                className="mt-5 font-serif text-4xl leading-tight text-[#153B36] sm:text-5xl"
              >
                Vergangene Veranstaltungen
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Diese Termine haben bereits stattgefunden. Eine Anmeldung ist
                nicht mehr möglich.
              </p>
            </div>

            <ul className="mt-10 divide-y divide-[#E5DED0] border-y border-[#E5DED0]">
              {pastEvents.map((event) => (
                <li
                  key={event.id}
                  className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
                >
                  <div>
                    <h3 className="font-serif text-xl text-[#153B36]">
                      {event.title}
                    </h3>
                    {event.detailsUrl ? (
                      <a
                        href={event.detailsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block py-1 text-sm font-semibold text-[#153B36] underline decoration-[#B08D57] underline-offset-4"
                      >
                        Zum Rückblick
                      </a>
                    ) : null}
                  </div>
                  <p className="text-sm text-slate-600">
                    {event.dates[event.dates.length - 1].label}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </div>
  );
}
