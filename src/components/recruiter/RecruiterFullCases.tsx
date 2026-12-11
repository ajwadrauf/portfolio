import type { RecruiterCase } from "@/lib/recruiterCases";
import { BadgeForgeWorkspace } from "./BadgeForgeWorkspace";
import { ProductionIntelligence } from "./ProductionIntelligence";
import { WeeklySalesReport } from "./WeeklySalesReport";

export function RecruiterFullCase({ slug }: { slug: RecruiterCase }) {
  switch (slug) {
    case "weekly-sales-update": return <WeeklySalesReport />;
    case "badgeforge": return <BadgeForgeWorkspace />;
    case "production-operations": return <ProductionIntelligence />;
  }
}
