import Link from "next/link";
import { Card, IconCircle, SectionTitle } from "@/components/ui";
import { knowledgeTopics } from "@/lib/mock-data";

export default function KnowledgePage() {
  return (
    <div className="space-y-6">
      <SectionTitle
        title="Knowledge Library"
        subtitle="Structured learning topics for electrical installation design basics."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {knowledgeTopics.map((topic) => (
          <Link key={topic.id} href={`/knowledge/${topic.id}`}>
            <Card className="flex items-start gap-4 transition hover:border-brand-200 hover:shadow-md">
              <IconCircle>📘</IconCircle>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase text-slate-400">
                  {topic.category}
                </p>
                <h3 className="text-lg font-semibold text-slate-900">{topic.title}</h3>
                <p className="text-sm text-slate-500">{topic.summary}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
