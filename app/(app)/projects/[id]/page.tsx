import Link from "next/link";
import { format } from "date-fns";
import { Badge, Card, PrimaryButton, SecondaryButton, SectionTitle } from "@/components/ui";
import { projectModules, projects } from "@/lib/mock-data";

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find((entry) => entry.id === params.id) ?? projects[0];

  return (
    <div className="space-y-6">
      <Link className="text-sm font-semibold text-brand-600" href="/projects">
        ← Back to projects
      </Link>
      <SectionTitle
        title={project.name}
        subtitle={`${project.client} · ${project.location}`}
      />

      <div className="flex flex-wrap gap-3">
        <Badge tone="brand">{project.voltage}</Badge>
        <Badge tone="emerald">{project.system}</Badge>
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">Project status</p>
          <p className="text-sm text-slate-600">Last updated {format(new Date(project.updatedAt), "PPP")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <SecondaryButton>Edit Project</SecondaryButton>
          <PrimaryButton>Export Report</PrimaryButton>
        </div>
      </Card>

      <div className="flex flex-wrap gap-3">
        {[
          "Overview",
          "Modules",
          "Report Builder",
          "Files",
        ].map((tab) => (
          <button
            key={tab}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {projectModules.map((module) => (
          <Card key={module.module} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">{module.module}</h3>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {module.status}
              </span>
            </div>
            <ul className="space-y-2 text-sm text-slate-500">
              {module.highlights.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <span>Last updated {format(new Date(module.updated), "PPP")}</span>
              <div className="flex gap-2">
                <button className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                  View runs
                </button>
                <button className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                  Set current
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
