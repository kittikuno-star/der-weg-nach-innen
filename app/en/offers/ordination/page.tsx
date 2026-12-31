import type { Metadata } from "next";
import Ordination2027Summary from "@/components/programme/Ordination2027Summary";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({ pathname: "/en/offers/ordination", title:"Ordination programme 2027", description:"German-language ordination programme at Wat Phra Dhammakaya Bavaria, 1–15 August 2027." });
export default function EnglishOrdinationPage() { return <Ordination2027Summary language="en" />; }
