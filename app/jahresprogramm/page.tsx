import type { Metadata } from "next";
import Programme2027 from "@/components/programme/Programme2027";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ pathname: "/jahresprogramm", title: "Jahresprogramm 2027 | Der Weg nach innen", description: "Die 52 geplanten Donnerstagstermine mit Phra Kittikuno: buddhistische Lehre, Meditation und Austausch online." });
export default function AnnualProgrammePage() { return <Programme2027 language="de" />; }
