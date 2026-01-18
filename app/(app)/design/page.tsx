import Link from "next/link";
import { Card, IconCircle, SectionTitle } from "@/components/ui";
import { designModules } from "@/lib/mock-data";
import { toSlug } from "@/lib/slug";

const moduleDescriptions: Record<string, string> = {
  "Estimation Load": "Estimate diversified demand and feeder capacity.",
  "Protective Device Setting": "Coordinate trip curves and selectivity targets.",
  "Short Circuit": "Calculate fault duties and equipment ratings.",
  "Voltage Drop": "Manage feeder drops with impedance-based checks.",
  "Power Factor Correction": "Size capacitor banks and target PF levels.",
  "Power Quality": "Evaluate harmonics and mitigation strategies.",
  "Conductor Sizing": "Determine conductor ampacity and derating.",
  "Raceway Sizing": "Check conduit fill and routing constraints.",
};

export default function DesignPage() {
  return (
    <div className="space-y-6">
      <SectionTitle
        title="Design Tools"
        subtitle="Calculation modules with consistent inputs, results, and project snapshots."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {designModules.map((module) => (
          <Link key={module} href={`/design/${toSlug(module)}`}>
            <Card className="flex items-start gap-4 transition hover:border-brand-200 hover:shadow-md">
              <IconCircle>🛠️</IconCircle>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-slate-900">{module}</h3>
                <p className="text-sm text-slate-500">
                  {moduleDescriptions[module] || "Module details and calculation notes."}
                </p>
                <p className="text-xs text-slate-400">
                  Metric units by default · Reference notes for NFPA/IEC/BS
                </p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
