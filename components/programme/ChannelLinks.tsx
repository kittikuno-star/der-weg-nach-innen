import { socialProfiles } from "@/data/socialProfiles";
import { zoomMeetingUrl, type ProgrammeLanguage } from "@/data/annualProgramme2027";

const labels = {
  de: { title: "Phra Kittikuno online", zoom: "Zoom-Meditation", info: "Dhamma-Impulse, Videos und gemeinsame Meditation." },
  en: { title: "Phra Kittikuno online", zoom: "Zoom meditation", info: "Dhamma reflections, videos and meditation together." },
  th: { title: "ติดตามพระกิตฺติคุโณออนไลน์", zoom: "สมาธิทาง Zoom", info: "ธรรมะ คลิปวิดีโอ และสมาธิร่วมกัน" },
} as const;

export default function ChannelLinks({ language, compact = false }: { language: ProgrammeLanguage; compact?: boolean }) {
  const copy=labels[language];
  return (
    <div className={compact ? "mt-6" : "mt-10 rounded-2xl border border-[#E5DED0] bg-[#F7F4ED] p-5 sm:p-6"}>
      <p className="font-semibold text-[#153B36]">{copy.title}</p>
      {!compact && <p className="mt-2 text-sm leading-6 text-slate-600">{copy.info}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {socialProfiles.map(profile=>(
          <a key={profile.url} href={profile.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-[#D9CDB7] bg-white px-4 py-2 text-sm font-semibold text-[#153B36] transition hover:border-[#B08D57] hover:bg-[#F7F4ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]">{profile.label ?? profile.name} <span aria-hidden="true" className="ml-1">↗</span></a>
        ))}
        <a href={zoomMeetingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-[#153B36] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#244B45]">{copy.zoom} <span aria-hidden="true" className="ml-1">↗</span></a>
      </div>
    </div>
  );
}
