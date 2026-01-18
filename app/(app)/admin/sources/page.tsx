import { Badge, Card, PrimaryButton, SectionTitle } from "@/components/ui";

const sources = [
  {
    name: "NFPA Journal",
    url: "https://www.nfpa.org/",
    standard: "NFPA",
    status: "Active",
  },
  {
    name: "IEC Insight",
    url: "https://www.iec.ch/",
    standard: "IEC",
    status: "Active",
  },
  {
    name: "IET Wiring Matters",
    url: "https://www.theiet.org/",
    standard: "BS",
    status: "Paused",
  },
];

export default function AdminSourcesPage() {
  return (
    <div className="space-y-6">
      <SectionTitle
        title="RSS Sources"
        subtitle="Manage RSS feeds, ingestion status, and standard tagging."
      />
      <div className="flex flex-wrap gap-3">
        <PrimaryButton>Add Source</PrimaryButton>
        <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
          Run ingestion now
        </button>
      </div>
      <div className="grid gap-4">
        {sources.map((source) => (
          <Card key={source.name} className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">{source.name}</h3>
              <p className="text-xs text-slate-500">{source.url}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="brand">{source.standard}</Badge>
              <Badge tone={source.status === "Active" ? "emerald" : "amber"}>
                {source.status}
              </Badge>
              <button className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                Edit
              </button>
              <button className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                Toggle
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
