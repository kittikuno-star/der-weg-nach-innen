import type { Metadata } from "next";
import Programme2027 from "@/components/programme/Programme2027";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ pathname: "/en/annual-programme", title: "2027 annual programme | The Way Within", description: "52 planned Thursday sessions of Buddhist teachings, meditation and discussion with Phra Kittikuno." });
export default function EnglishAnnualProgrammePage() { return <Programme2027 language="en" />; }
