import Link from "next/link";
import { Card, PrimaryButton, SectionTitle } from "@/components/ui";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-md space-y-6">
        <SectionTitle
          title="Welcome back"
          subtitle="Sign in to access projects, bookmarks, and admin tools."
        />
        <Card className="space-y-4">
          <label className="text-xs font-semibold text-slate-500">
            Email
            <input
              type="email"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              placeholder="you@company.com"
            />
          </label>
          <label className="text-xs font-semibold text-slate-500">
            Password
            <input
              type="password"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              placeholder="••••••••"
            />
          </label>
          <PrimaryButton className="w-full">Sign in</PrimaryButton>
          <p className="text-xs text-slate-500">
            SSO-ready. Admins manage RSS sources and knowledge content.
          </p>
        </Card>
        <Link className="text-sm font-semibold text-brand-600" href="/home">
          Continue as guest →
        </Link>
      </div>
    </div>
  );
}
