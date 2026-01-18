import Link from "next/link";
import { format } from "date-fns";
import { Badge, Card, PrimaryButton, SectionTitle } from "@/components/ui";
import { projects } from "@/lib/mock-data";

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SectionTitle
          title="Projects"
          subtitle="Manage project metadata, module runs, and reports."
        />
        <div className="flex flex-wrap gap-2">
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
            Grid
          </button>
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
            List
          </button>
          <PrimaryButton>New Project</PrimaryButton>
        </div>
      </div>

      <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600"
          placeholder="Search projects, tags, clients"
        />
        <div className="flex flex-wrap gap-2">
          <Badge tone="brand">Healthcare</Badge>
          <Badge tone="emerald">Infrastructure</Badge>
          <Badge>Critical</Badge>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Link key={project.id} href={`/projects/${project.id}`}>
            <Card className="space-y-4 transition hover:border-brand-200 hover:shadow-md">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  Updated {format(new Date(project.updatedAt), "PPP")}
                </span>
              </div>
              <div className="text-sm text-slate-500">
                {project.client} · {project.location}
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                <span className="rounded-lg bg-slate-100 px-2 py-1">{project.voltage}</span>
                <span className="rounded-lg bg-slate-100 px-2 py-1">{project.system}</span>
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-lg bg-slate-100 px-2 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
