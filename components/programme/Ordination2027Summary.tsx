import Link from "next/link";
import Container from "@/components/ui/Container";

const text = {
  en: {
    eyebrow: "Wat Phra Dhammakaya Bavaria",
    title: "German-language ordination programme 2027",
    intro: "The annual programme provides an introduction to Theravāda monastic life, meditation, the Dhamma and Buddhist discipline. Participation requirements and the exact programme are confirmed by the organiser.",
    date: "1–15 August 2027",
    ceremony: "Ordination ceremony: Sunday, 8 August 2027",
    caution: "These dates are listed on the official programme website. Please check eligibility, registration and any changes directly with the organiser.",
    source: "Official programme and registration information",
    details: "Detailed information in German",
    back: "Back to Wat Bavaria",
    location: "/en/locations/bavaria",
  },
  th: {
    eyebrow: "วัดพระธรรมกายบาวาเรีย",
    title: "โครงการบรรพชาอุปสมบทภาษาเยอรมัน ปี 2570",
    intro: "โครงการประจำปีเปิดโอกาสให้ผู้สนใจได้เรียนรู้ชีวิตสมณะในพระพุทธศาสนาเถรวาท ฝึกสมาธิ ศึกษาธรรมะและพระวินัย โดยผู้จัดโครงการจะเป็นผู้ยืนยันคุณสมบัติและรายละเอียดการเข้าร่วม",
    date: "1–15 สิงหาคม 2570 (ค.ศ. 2027)",
    ceremony: "พิธีอุปสมบท: วันอาทิตย์ที่ 8 สิงหาคม 2570",
    caution: "วันที่ข้างต้นเป็นข้อมูลจากเว็บไซต์โครงการอย่างเป็นทางการ กรุณาตรวจสอบคุณสมบัติ การสมัคร และการเปลี่ยนแปลงจากผู้จัดโดยตรง",
    source: "เว็บไซต์โครงการและข้อมูลการสมัคร",
    details: "ข้อมูลรายละเอียดภาษาเยอรมัน",
    back: "กลับไปหน้าวัดพระธรรมกายบาวาเรีย",
    location: "/th/locations/bavaria",
  },
} as const;

export default function Ordination2027Summary({language}: {language: "en" | "th"}) {
  const t = text[language];
  return <section lang={language} className="bg-[#F7F4ED] py-16 sm:py-24">
    <Container>
      <div className="mx-auto max-w-4xl rounded-[30px] border border-[#DED9CF] bg-white p-7 sm:p-12">
        <Link href={t.location} className="font-semibold text-[#153B36] underline underline-offset-4">{t.back}</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-[#9A7644]">{t.eyebrow}</p>
        <h1 className="mt-5 font-serif text-4xl leading-tight text-[#153B36] sm:text-5xl">{t.title}</h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">{t.intro}</p>
        <div className="mt-7 rounded-2xl bg-[#EFE8DC] p-6">
          <p className="text-xl font-semibold text-[#153B36]">{t.date}</p>
          <p className="mt-3 font-semibold text-[#153B36]">{t.ceremony}</p>
          <p className="mt-3 text-slate-600">Wat Phra Dhammakaya Bavaria · Heinkelstraße 1 · 86343 Königsbrunn</p>
        </div>
        <p className="mt-6 leading-8 text-slate-600">{t.caution}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="https://www.monkslife.org/de/" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#153B36] px-6 py-3 font-semibold text-white">{t.source}</a>
          <Link href="/angebote/ordination" className="rounded-full border border-[#153B36] px-6 py-3 font-semibold text-[#153B36]">{t.details}</Link>
        </div>
      </div>
    </Container>
  </section>;
}
