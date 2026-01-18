import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Badge, Card, PrimaryButton, SectionTitle } from "@/components/ui";
import { newsItems } from "@/lib/mock-data";

const standards = ["NFPA", "IEC", "BS"];
const categories = ["Protection", "Cables", "Power Quality", "Codes", "Case Study"];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SectionTitle
          title="News Feed"
          subtitle="Curated standards updates, case studies, and industry insights."
        />
        <PrimaryButton>Manage RSS Sources</PrimaryButton>
      </div>

      <Card className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-4">
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">
              Standard
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {standards.map((standard) => (
                <Badge key={standard} tone="brand">
                  {standard}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">
              Category
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge key={category}>{category}</Badge>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">
              Region
            </label>
            <select className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
              <option>All regions</option>
              <option>North America</option>
              <option>Europe</option>
              <option>UK</option>
              <option>Global</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">
              Date range
            </label>
            <input
              type="text"
              placeholder="Last 30 days"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="font-semibold text-slate-900">Sort</span>
            <button className="rounded-lg border border-slate-200 px-3 py-1 text-sm">
              Latest
            </button>
            <button className="rounded-lg border border-slate-200 px-3 py-1 text-sm">
              Most saved
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Reference notes are informational only (no legal compliance claims).
          </p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {newsItems.map((item) => (
          <Card key={item.id} className="flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100">
                {item.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge tone="brand">{item.standard}</Badge>
                  <Badge>{item.category}</Badge>
                  {item.region ? <Badge tone="emerald">{item.region}</Badge> : null}
                </div>
                <Link
                  className="text-lg font-semibold text-slate-900 hover:text-brand-600"
                  href={`/news/${item.id}`}
                >
                  {item.title}
                </Link>
                <p className="text-sm text-slate-500">{item.summary}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500">
                {item.source} · {formatDistanceToNow(new Date(item.publishedAt))} ago
              </div>
              <button className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                Save
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
