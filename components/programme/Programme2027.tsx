import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Video } from "lucide-react";
import ChannelLinks from "@/components/programme/ChannelLinks";
import Container from "@/components/ui/Container";
import { onlineRegistrationUrl, programmeQuarterImages, programmeRoutes, programmeSessions, zoomMeetingUrl, type ProgrammeLanguage, type ProgrammeSession } from "@/data/annualProgramme2027";
import { getBerlinDateValue } from "@/lib/berlinDate";

const copy = {
  de: {
    title: "Jahresprogramm 2027",
    subtitle: "Donnerstags: Der Weg nach innen",
    intro: "52 geplante Themenabende mit Phra Kittikuno. Buddhistische Lehre, geführte Meditation und Austausch für den Alltag.",
    time: "Donnerstags · 19:30–20:45 Uhr (deutsche Ortszeit) · auf Deutsch",
    notice: "Unterrichtspausen und Feiertage sind noch nicht berücksichtigt. Änderungen sind möglich. Bitte bestätigen Sie den Termin vor der Teilnahme.",
    agenda: "Zum vollständigen Jahresprogramm",
    register: "Zur Anmeldung",
    zoom: "Direkt zu Zoom",
    download: "Originalplakat ansehen",
    planned: "Geplanter Termin",
    quarters: ["Januar – März", "April – Juni", "Juli – September", "Oktober – Dezember"],
    past: "Vergangene Termine",
    secondaryLanguage: "Thai",
  },
  en: {
    title: "2027 annual programme",
    subtitle: "The Way Within on Thursdays",
    intro: "52 planned evenings with Phra Kittikuno: Buddhist teachings, guided meditation and discussion for everyday life.",
    time: "Thursdays · 19:30–20:45 (German local time) · sessions in German",
    notice: "Teaching breaks and public holidays are not yet included. Dates may change; please confirm before attending.",
    agenda: "View the full annual programme",
    register: "Register",
    zoom: "Join via Zoom",
    download: "View original poster",
    planned: "Planned date",
    quarters: ["January – March", "April – June", "July – September", "October – December"],
    past: "Past dates",
    secondaryLanguage: "Thai",
  },
  th: {
    title: "กำหนดการประจำปี 2570 (2027)",
    subtitle: "เส้นทางสู่ความสงบภายใน ทุกวันพฤหัสบดี",
    intro: "กำหนดการ 52 หัวข้อธรรมะกับพระกิตฺติคุโณ เรียนรู้หลักธรรม ฝึกสมาธิ และแลกเปลี่ยนข้อคิดเพื่อนำไปใช้ในชีวิตประจำวัน",
    time: "ทุกวันพฤหัสบดี · 19.30–20.45 น. (เวลาประเทศเยอรมนี) · ภาษาเยอรมัน",
    notice: "ยังไม่รวมวันหยุดและช่วงงดเรียน กำหนดการอาจเปลี่ยนแปลง กรุณาตรวจสอบก่อนเข้าร่วม",
    agenda: "ดูกำหนดการตลอดปี",
    register: "สมัครเข้าร่วม",
    zoom: "เข้าร่วมทาง Zoom",
    download: "เปิดโปสเตอร์ต้นฉบับ",
    planned: "กำหนดการเบื้องต้น",
    quarters: ["มกราคม – มีนาคม", "เมษายน – มิถุนายน", "กรกฎาคม – กันยายน", "ตุลาคม – ธันวาคม"],
    past: "กำหนดการที่ผ่านมา",
    secondaryLanguage: "Deutsch",
  },
} as const;

function localDate(date: string, language: ProgrammeLanguage) {
  const locale = language === "th" ? "th-TH-u-ca-buddhist" : language === "en" ? "en-GB" : "de-DE";
  return new Intl.DateTimeFormat(locale, { day:"numeric", month:"long", year:"numeric", timeZone:"UTC" }).format(new Date(date+"T12:00:00Z"));
}
export function ProgrammeActions({ language }: { language: ProgrammeLanguage }) {
  const t=copy[language];
  return <div className="mt-6 flex flex-wrap gap-3">
    <a href={zoomMeetingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#153B36] px-6 py-3 font-semibold text-white transition hover:bg-[#244B45] focus-visible:ring-2 focus-visible:ring-[#B08D57]"><Video aria-hidden="true" className="size-5" />{t.zoom}</a>
    <a href={onlineRegistrationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#153B36] bg-white px-6 py-3 font-semibold text-[#153B36] transition hover:bg-[#EEF2EF]">{t.register}</a>
  </div>;
}

export function OnlineCourseCard({ language }: { language: ProgrammeLanguage }) {
  const t=copy[language];
  return <article lang={language} className="mx-auto mt-10 max-w-3xl rounded-[30px] border border-[#E3D5B8] bg-[#F7F2E8] p-8 sm:p-10">
    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9A7644]">Online · Zoom</p>
    <h3 className="mt-5 font-serif text-3xl leading-tight text-[#153B36]">{t.subtitle}</h3>
    <p className="mt-5 flex gap-3 font-semibold text-[#153B36]"><CalendarDays aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#B08D57]" />{t.time}</p>
    <p className="mt-4 text-sm leading-6 text-slate-700">{t.notice}</p>
    <ProgrammeActions language={language} />
    <Link href={programmeRoutes[language]} className="mt-5 inline-flex items-center gap-2 font-semibold text-[#153B36] underline decoration-[#B08D57] underline-offset-4">{t.agenda}<ArrowRight aria-hidden="true" className="size-4" /></Link>
  </article>;
}

export function ProgrammeTeaser({ language }: { language: ProgrammeLanguage }) {
  const t=copy[language];
  // Show the poster of the quarter that contains the next session.
  const today=getBerlinDateValue();
  const nextSession=programmeSessions.find(item=>item.date>=today) ?? programmeSessions[programmeSessions.length-1];
  const quarter=Math.floor((Number(nextSession.date.slice(5,7))-1)/3);
  return <section id="programme-2027" className="border-b border-[#E5DED0] bg-white py-16 sm:py-24">
    <Container>
      <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7644]">{t.title}</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#153B36] sm:text-5xl">{t.subtitle}</h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">{t.intro}</p>
          <p className="mt-5 flex gap-3 text-base font-semibold text-[#153B36]"><CalendarDays aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#B08D57]" />{t.time}</p>
          <p className="mt-5 rounded-2xl border border-[#E5DED0] bg-[#F7F4ED] p-4 text-sm leading-6 text-slate-700">{t.notice}</p>
          <Link href={programmeRoutes[language]} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border border-[#153B36] px-6 py-3 font-semibold text-[#153B36] hover:bg-[#F7F4ED]">{t.agenda}<ArrowRight aria-hidden="true" className="size-4" /></Link>
          <ProgrammeActions language={language} />
          <ChannelLinks language={language} />
        </div>
        <Link href={programmeRoutes[language]} className="relative mx-auto block aspect-[2/3] w-full max-w-sm overflow-hidden rounded-[24px] bg-[#F7F4ED] shadow-[0_24px_70px_rgba(21,59,54,0.12)]">
          <Image src={programmeQuarterImages[quarter]} alt={t.title+" · "+t.quarters[quarter]} fill sizes="(min-width: 1024px) 34vw, 88vw" className="object-contain" />
        </Link>
      </div>
    </Container>
  </section>;
}

function SessionList({ sessions, language }: { sessions: ProgrammeSession[]; language: ProgrammeLanguage }) {
  return <ol className="divide-y divide-[#E5DED0]">
    {sessions.map(session=><li key={session.date} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
      <time dateTime={session.date} className="text-sm font-semibold text-[#9A7644]">{localDate(session.date, language)}</time>
      <div><p className="font-semibold leading-7 text-[#153B36]">{session[language]}</p><p lang={language === "th" ? "de" : "th"} className="mt-1 text-sm leading-6 text-slate-600">{language === "th" ? session.de : session.th}</p></div>
    </li>)}
  </ol>;
}

export default function Programme2027({ language }: { language: ProgrammeLanguage }) {
  const t=copy[language];
  const today=getBerlinDateValue();
  return <div lang={language} className="bg-[#F7F4ED] text-slate-700">
    <section className="border-b border-[#E5DED0] bg-white py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7644]">{t.subtitle}</p>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-[#153B36] sm:text-6xl">{t.title}</h1>
          <p className="mt-6 text-lg leading-8">{t.intro}</p>
          <p className="mt-5 font-semibold text-[#153B36]">{t.time}</p>
          <p className="mt-5 rounded-2xl border border-[#E5DED0] bg-[#F7F4ED] p-4 text-sm leading-6">{t.notice}</p>
          <ProgrammeActions language={language} />
          <nav aria-label={t.title} className="mt-8 flex flex-wrap gap-3">
            {t.quarters.map((label,index)=><a key={label} href={"#quarter-"+(index+1)} className="rounded-full border border-[#D8C9AD] px-4 py-2 text-sm font-semibold text-[#153B36] hover:bg-[#F7F4ED]">{label}</a>)}
          </nav>
        </div>
      </Container>
    </section>
    <Container className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-14">
        {t.quarters.map((quarter,index)=>{
          const sessions=programmeSessions.filter(item=>Math.floor((Number(item.date.slice(5,7))-1)/3)===index);
          const upcoming=sessions.filter(item=>item.date>=today);
          const past=sessions.filter(item=>item.date<today);
          return <section key={quarter} id={"quarter-"+(index+1)} className="scroll-mt-24 rounded-[30px] border border-[#E3E1DA] bg-white p-5 shadow-sm sm:p-8">
            <h2 className="font-serif text-3xl text-[#153B36] sm:text-4xl">{quarter}</h2>
            <div className="mt-7 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
              <div className="self-start">
                <a href={programmeQuarterImages[index]} target="_blank" rel="noopener noreferrer" className="relative mx-auto block aspect-[2/3] w-full max-w-md overflow-hidden rounded-xl border border-[#E5DED0] bg-[#F7F4ED]">
                  <Image src={programmeQuarterImages[index]} alt={t.title+" · "+quarter+" (Deutsch / Thai)"} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-contain" />
                </a>
                <a href={programmeQuarterImages[index]} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-[#153B36] underline decoration-[#B08D57] underline-offset-4">{t.download}</a>
              </div>
              <div>
                {upcoming.length > 0 ? <SessionList sessions={upcoming} language={language} /> : null}
                {past.length > 0 ? <details className="mt-4 rounded-xl border border-[#E5DED0] bg-[#F7F4ED] px-5">
                  <summary className="cursor-pointer py-4 font-semibold text-[#153B36]">{t.past} ({past.length})</summary>
                  <SessionList sessions={past} language={language} />
                </details> : null}
              </div>
            </div>
          </section>;
        })}
      </div>
    </Container>
  </div>;
}
