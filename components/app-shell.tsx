"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";
import { NavLink } from "./ui";
import clsx from "clsx";

const navItems = [
  { label: "Home", href: "/home", icon: "📰" },
  { label: "Design", href: "/design", icon: "🧮" },
  { label: "Projects", href: "/projects", icon: "📁" },
  { label: "Knowledge", href: "/knowledge", icon: "📚" },
];

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-lg font-semibold text-white">
              ⚡
            </div>
            <div>
              <p className="text-sm text-slate-500">Electrical Installation Design Hub</p>
              <p className="text-base font-semibold text-slate-900">Workspace</p>
            </div>
          </div>
          <div className="flex w-full max-w-xl items-center gap-3">
            <div className="relative w-full">
              <input
                placeholder="Search news, projects, knowledge..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 outline-none transition focus:border-brand-400 focus:bg-white"
              />
              <span className="absolute right-3 top-2.5 text-sm text-slate-400">⌘K</span>
            </div>
            <button className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 lg:inline-flex">
              Sign in
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-6">
        <aside className="hidden w-64 flex-col gap-3 lg:flex">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase text-slate-400">Navigation</p>
            <nav className="mt-3 flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  active={pathname === item.href || pathname.startsWith(item.href + "/")}
                />
              ))}
            </nav>
          </div>
          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-4">
            <p className="text-sm font-semibold text-brand-700">Admin tools</p>
            <p className="mt-2 text-xs text-brand-700">
              Manage RSS sources and knowledge content from the admin console.
            </p>
            <Link
              className="mt-3 inline-flex text-sm font-semibold text-brand-700"
              href="/admin/sources"
            >
              Go to Admin →
            </Link>
          </div>
        </aside>
        <main className="flex-1 pb-20 lg:pb-6">{children}</main>
      </div>
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex flex-col items-center gap-1 text-xs font-semibold",
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "text-brand-700"
                  : "text-slate-500"
              )}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
