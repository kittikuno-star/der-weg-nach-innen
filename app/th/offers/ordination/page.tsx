import type { Metadata } from "next";
import Ordination2027Summary from "@/components/programme/Ordination2027Summary";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({ pathname: "/th/offers/ordination", title:"โครงการบรรพชาอุปสมบท ปี 2570", description:"โครงการบรรพชาอุปสมบทภาษาเยอรมัน ณ วัดพระธรรมกายบาวาเรีย 1–15 สิงหาคม 2570" });
export default function ThaiOrdinationPage() { return <Ordination2027Summary language="th" />; }
