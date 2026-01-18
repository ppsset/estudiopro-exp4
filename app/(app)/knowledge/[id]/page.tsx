import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { knowledgeTopics } from "@/lib/mock-data";

export default function KnowledgeDetailPage({ params }: { params: { id: string } }) {
  const topic = knowledgeTopics.find((entry) => entry.id === params.id);
  if (!topic) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link className="text-sm font-semibold text-brand-600" href="/knowledge">
        ← Back to library
      </Link>
      <SectionTitle title={topic.title} subtitle={topic.summary} />
      <div className="flex flex-wrap gap-2">
        <Badge tone="brand">{topic.category}</Badge>
        {topic.keyTerms.map((term) => (
          <Badge key={term}>{term}</Badge>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <Card className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">Outline</h3>
          <ol className="list-decimal space-y-2 pl-4 text-sm text-slate-600">
            {topic.outline.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
            Diagram placeholder: add one-line diagram, waveform, or coordination curve.
          </div>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">Quick quiz</h3>
          <div className="space-y-3 text-sm text-slate-600">
            <p>Which factor most influences ampacity derating?</p>
            <div className="space-y-2">
              {[
                "Ambient temperature",
                "Color of insulation",
                "Name of equipment",
                "Breaker brand",
              ].map((answer) => (
                <label key={answer} className="flex items-center gap-2">
                  <input type="radio" name="quiz" />
                  {answer}
                </label>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
            Admins can edit learning content and quiz sets from the content manager.
          </div>
        </Card>
      </div>
    </div>
  );
}
