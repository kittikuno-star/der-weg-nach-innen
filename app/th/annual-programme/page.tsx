import type { Metadata } from "next";
import Programme2027 from "@/components/programme/Programme2027";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ pathname: "/th/annual-programme", title: "กำหนดการประจำปี 2570 | เส้นทางสู่ความสงบภายใน", description: "52 หัวข้อธรรมะและสมาธิออนไลน์ประจำวันพฤหัสบดี กับพระกิตฺติคุโณ" });
export default function ThaiAnnualProgrammePage() { return <Programme2027 language="th" />; }
