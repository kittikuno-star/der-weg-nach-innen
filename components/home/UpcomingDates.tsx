import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react";

import Container from "@/components/ui/Container";
import {
  onlineRegistrationUrl,
  programmeSessions,
  type ProgrammeLanguage,
} from "@/data/annualProgramme2027";
import { weeklyCourseEvents } from "@/data/weeklyCourseEvents";
import { getBerlinDateValue } from "@/lib/berlinDate";

const weekdays = [
  "Montag",
  "Dienstag",
  "Mittwoch",
  "Donnerstag",
  "Freitag",
  "Samstag",
  "Sonntag",
];

const copy = {
  de: {
    eyebrow: "Meditation jede Woche",
    title: "Nächste Termine",
    intro: "Kommen Sie vorbei oder nehmen Sie online teil – auch ohne Vorkenntnisse. Die Kurse vor Ort sind kostenfrei.",
    weekdays: weekdays.map((day) => `Jeden ${day}`),
    onSite: "Vor Ort",
    online: "Online · Zoom",
    onlineTitle: "Der Weg nach innen",
    onlineTime: "19:30–20:45 Uhr",
    next: "Nächster Termin",
    register: "Anmelden",
    all: "Alle Kurse ansehen",
    notice: "An Feiertagen können Termine ausfallen. Bitte fragen Sie vorher kurz nach.",
    locale: "de-DE",
    registrationPath: "/anmeldung",
    coursesPath: "/kurse",
  },
  en: {
    eyebrow: "Meditation every week",
    title: "Upcoming dates",
    intro: "Visit us in person or join online – no experience needed. The courses at our temples are free of charge.",
    weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => `Every ${day}`),
    onSite: "In person",
    online: "Online · Zoom",
    onlineTitle: "The Way Within",
    onlineTime: "19:30–20:45",
    next: "Next session",
    register: "Register",
    all: "View all courses",
    notice: "Sessions may not take place on public holidays. Please check with us beforehand.",
    locale: "en-GB",
    registrationPath: "/en/registration",
    coursesPath: "/en/courses",
  },
  th: {
    eyebrow: "สมาธิประจำสัปดาห์",
    title: "กิจกรรมที่กำลังจะมาถึง",
    intro: "เข้าร่วมได้ทั้งที่วัดและทางออนไลน์ ผู้เริ่มต้นก็เข้าร่วมได้ กิจกรรมที่วัดไม่มีค่าใช้จ่าย",
    weekdays: ["วันจันทร์", "วันอังคาร", "วันพุธ", "วันพฤหัสบดี", "วันศุกร์", "วันเสาร์", "วันอาทิตย์"].map((day) => `ทุก${day}`),
    onSite: "ที่วัด",
    online: "ออนไลน์ · Zoom",
    onlineTitle: "Der Weg nach innen",
    onlineTime: "19.30–20.45 น.",
    next: "ครั้งต่อไป",
    register: "ลงทะเบียน",
    all: "ดูหลักสูตรทั้งหมด",
    notice: "อาจงดกิจกรรมในวันหยุด กรุณาสอบถามก่อนเข้าร่วม",
    locale: "th-TH-u-ca-buddhist",
    registrationPath: "/th/registration",
    coursesPath: "/th/courses",
  },
} as const;

type DateCard = {
  id: string;
  weekday: number;
  label: string;
  title: string;
  time: string;
  place?: string;
  next?: { date: string; topic: string };
  href: string;
  external: boolean;
};

function formatTime(time: string, language: ProgrammeLanguage) {
  const plain = time.replace(" Uhr", "");
  if (language === "th") return `${plain.replaceAll(":", ".")} น.`;
  return language === "en" ? plain : time;
}

export default function UpcomingDates({ language }: { language: ProgrammeLanguage }) {
  const t = copy[language];
  const today = getBerlinDateValue();
  const nextSession = programmeSessions.find((session) => session.date >= today);

  const cards: DateCard[] = weeklyCourseEvents.flatMap((course) =>
    course.status === "active" && course.weekday && course.time
      ? [{
          id: course.id,
          weekday: weekdays.indexOf(course.weekday),
          label: t.onSite,
          title: course.temple,
          time: formatTime(course.time, language),
          place: `${course.street}, ${course.postalCode} ${course.city}`,
          href: `${t.registrationPath}?course=${course.id}`,
          external: false,
        }]
      : [],
  );

  if (nextSession) {
    cards.push({
      id: "online-thursday",
      weekday: weekdays.indexOf("Donnerstag"),
      label: t.online,
      title: t.onlineTitle,
      time: t.onlineTime,
      next: {
        date: new Intl.DateTimeFormat(t.locale, {
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        }).format(new Date(`${nextSession.date}T12:00:00Z`)),
        topic: nextSession[language],
      },
      href: onlineRegistrationUrl,
      external: true,
    });
  }

  cards.sort((a, b) => a.weekday - b.weekday);

  return (
    <section
      id="upcoming-dates"
      lang={language}
      aria-labelledby="upcoming-dates-heading"
      className="scroll-mt-20 border-b border-[#E5DED0] bg-[#F7F4ED] py-14 sm:py-20"
    >
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8C6B35]">{t.eyebrow}</p>
            <h2 id="upcoming-dates-heading" className="mt-4 font-serif text-4xl leading-tight text-[#153B36] sm:text-5xl">{t.title}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{t.intro}</p>
          </div>
          <Link href={t.coursesPath} className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-[#153B36] underline decoration-[#B08D57] underline-offset-8">
            {t.all}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <ul className="mt-9 grid gap-5 lg:grid-cols-3">
          {cards.map((card) => (
            <li key={card.id} className="flex flex-col rounded-[28px] border border-[#E1DDD3] bg-white p-6 shadow-[0_18px_55px_rgba(21,59,54,0.06)] sm:p-8">
              <p className="text-sm font-semibold text-[#8C6B35]">{card.label}</p>
              <h3 className="mt-2 font-serif text-3xl leading-tight text-[#153B36]">{t.weekdays[card.weekday]}</h3>
              <p className="mt-4 flex items-center gap-3 text-lg font-semibold text-[#153B36]">
                <Clock3 aria-hidden="true" className="size-5 shrink-0 text-[#B08D57]" />
                {card.time}
              </p>
              <div className="mt-3 flex flex-1 items-start gap-3 leading-7 text-slate-600">
                {card.next ? (
                  <CalendarDays aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#B08D57]" />
                ) : (
                  <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#B08D57]" />
                )}
                <p>
                  <span className="block font-semibold text-[#153B36]">
                    {card.next ? `${t.next}: ${card.next.date}` : card.title}
                  </span>
                  {card.next ? card.next.topic : card.place}
                </p>
              </div>
              <Link
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                aria-label={`${t.register}: ${card.title}, ${t.weekdays[card.weekday]}`}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#153B36] px-6 py-3 font-semibold text-white transition hover:bg-[#244B45] sm:self-start"
              >
                {t.register}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm leading-6 text-slate-600">{t.notice}</p>
      </Container>
    </section>
  );
}
