"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { CheckCircle2, Clock3, FileText, Search } from "lucide-react";

export default function DemoSectionPage({ title, description, items }: { title: string; description: string; items: string[] }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const filtered = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-white to-amber-50/70 px-6 py-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600">CPUTEK LMS · Company workspace</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">{description}</p>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search this section..." className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-amber-400" />
          </div>
          <button onClick={() => setNotice("This is a frontend demo. No production data has been changed.")} className="rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-amber-300">Demo action</button>
        </div>
        {notice && <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{notice}</p>}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item, index) => (
            <button key={item} onClick={() => setSelected(item)} className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${selected === item ? "border-amber-400 ring-2 ring-amber-100" : "border-slate-200"}`}>
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><FileText size={19} /></span>
                {selected === item ? <CheckCircle2 size={18} className="text-emerald-500" /> : <Clock3 size={18} className="text-slate-300" />}
              </div>
              <h2 className="mt-4 font-semibold text-slate-900">{item}</h2>
              <p className="mt-1 text-xs text-slate-500">{index + 1} · Demo record</p>
              <p className="mt-3 text-xs font-semibold text-amber-700">View details →</p>
            </button>
          ))}
          {filtered.length === 0 && <p className="text-sm text-slate-500">No matching demo records.</p>}
        </div>
        {selected && <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Selected record</p><p className="mt-1 font-semibold text-slate-900">{selected}</p><p className="mt-1 text-sm text-slate-600">This detail panel is interactive demo content. No data is saved.</p></div>}
      </div>
    </DashboardLayout>
  );
}
