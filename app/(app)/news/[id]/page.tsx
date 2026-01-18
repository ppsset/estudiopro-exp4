import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { Badge, Card, SecondaryButton } from "@/components/ui";
import { newsItems } from "@/lib/mock-data";

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  const item = newsItems.find((entry) => entry.id === params.id);
  if (!item) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link className="text-sm font-semibold text-brand-600" href="/home">
        ← Back to feed
      </Link>
      <Card className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge tone="brand">{item.standard}</Badge>
          <Badge>{item.category}</Badge>
          {item.region ? <Badge tone="emerald">{item.region}</Badge> : null}
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-slate-900">{item.title}</h1>
          <p className="text-sm text-slate-500">
            {item.source} · {format(new Date(item.publishedAt), "PPP")}
          </p>
        </div>
        <p className="text-sm text-slate-600">{item.summary}</p>
        <p className="text-sm text-slate-500">
          Reference notes: This summary is informational only. Confirm requirements in the
          official standard and jurisdiction.
        </p>
        <div className="flex flex-wrap gap-3">
          <SecondaryButton>Save</SecondaryButton>
          <a
            className="inline-flex items-center rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
            href={item.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Visit Source
          </a>
        </div>
      </Card>
    </div>
  );
}
