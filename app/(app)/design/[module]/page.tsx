import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Card,
  PrimaryButton,
  SecondaryButton,
  SectionTitle,
} from "@/components/ui";
import { designModules } from "@/lib/mock-data";
import { toSlug } from "@/lib/slug";

const moduleSteps = [
  {
    title: "Project context",
    fields: ["Project name", "Location", "Voltage level", "System type"],
  },
  {
    title: "Load inputs",
    fields: ["Connected load", "Demand factor", "Power factor", "Diversity"],
  },
  {
    title: "Standard reference notes",
    fields: ["NFPA/IEC/BS notes (informational)", "Assumptions"],
  },
];

export default function ModulePage({ params }: { params: { module: string } }) {
  const moduleName = designModules.find((mod) => toSlug(mod) === params.module);
  if (!moduleName) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link className="text-sm font-semibold text-brand-600" href="/design">
        ← Back to modules
      </Link>
      <SectionTitle
        title={moduleName}
        subtitle="Capture inputs, calculate results, and save snapshots to a project."
      />
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <Card className="space-y-6">
          {moduleSteps.map((section) => (
            <div key={section.title} className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-700">
                {section.title}
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {section.fields.map((field) => (
                  <label key={field} className="text-xs font-semibold text-slate-500">
                    {field}
                    <input
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
                      placeholder={`Enter ${field.toLowerCase()}`}
                    />
                  </label>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-wrap gap-3">
            <PrimaryButton>Calculate</PrimaryButton>
            <SecondaryButton>Save to Project</SecondaryButton>
            <SecondaryButton>Export PDF</SecondaryButton>
            <SecondaryButton>Reset</SecondaryButton>
          </div>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">Results</h3>
          <div className="space-y-3 text-sm text-slate-600">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-500">Key outputs</p>
              <ul className="mt-2 space-y-2">
                <li>Demand load: 120 kVA</li>
                <li>Feeder current: 168 A</li>
                <li>Recommended OCPD: 200 A</li>
              </ul>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-700">
              <p className="text-xs font-semibold">Warnings</p>
              <p className="mt-1 text-xs">Voltage drop exceeds 3% on feeder 2.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-xs font-semibold text-slate-500">Assumptions</p>
              <p className="mt-1 text-xs">
                Metric units used. Reference notes are informational only.
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
            Save snapshots to projects to maintain calculation history and set current runs.
          </div>
        </Card>
      </div>
    </div>
  );
}
