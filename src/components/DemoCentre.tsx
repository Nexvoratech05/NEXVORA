"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BarChart3, Bot, Database, Play, RefreshCw, ShieldCheck, UserCheck } from "lucide-react";

type DemoId = "qa" | "data" | "assistant" | "attendance" | "automation";

const demos: Record<DemoId, { title: string; description: string; icon: typeof BarChart3; action: string }> = {
  qa: { title: "QA CRM Dashboard", description: "Review synthetic agent evaluations and quality scores.", icon: BarChart3, action: "Run sample evaluation" },
  data: { title: "Data Engineering Dashboard", description: "Inspect sample records through Bronze, Silver, and Gold stages.", icon: Database, action: "Run pipeline simulation" },
  assistant: { title: "AI Document Assistant", description: "Ask a question against a small local demonstration knowledge base.", icon: Bot, action: "Ask suggested question" },
  attendance: { title: "Odoo Attendance Integration", description: "Synchronise sample attendance records without connecting to a real system.", icon: UserCheck, action: "Simulate synchronisation" },
  automation: { title: "Business Automation", description: "Run a local workflow example and inspect its stages.", icon: ShieldCheck, action: "Run workflow" },
};

const assistantAnswer = "This is a local retrieval demonstration. The sample policy requires a quality review to be completed before a coaching action is assigned.";

export function DemoCentre() {
  const [active, setActive] = useState<DemoId>("qa");
  const [runs, setRuns] = useState<Record<DemoId, number>>({ qa: 0, data: 0, assistant: 0, attendance: 0, automation: 0 });
  const [agent, setAgent] = useState("All agents");
  const [query, setQuery] = useState("");
  const current = demos[active];
  const runCount = runs[active];
  const status = useMemo(() => runCount ? "Completed locally" : "Ready to run", [runCount]);

  function runDemo() {
    setRuns((currentRuns) => ({ ...currentRuns, [active]: currentRuns[active] + 1 }));
  }

  function resetDemo() {
    setRuns({ qa: 0, data: 0, assistant: 0, attendance: 0, automation: 0 });
    setQuery("");
    setAgent("All agents");
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-cyan-200 bg-cyan-50 px-5 py-4 text-sm text-navy-950 flex gap-3 items-start">
        <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <p><strong>Synthetic demonstration data.</strong> These local demos do not access customer data, production systems, biometric devices, or external services.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3" role="tablist" aria-label="Available interactive demonstrations">
        {(Object.keys(demos) as DemoId[]).map((id) => {
          const item = demos[id];
          const Icon = item.icon;
          const selected = id === active;
          return <button key={id} role="tab" aria-selected={selected} onClick={() => setActive(id)} className={`min-h-24 rounded-xl p-4 text-left border transition-colors ${selected ? "bg-navy-950 text-white border-navy-950" : "bg-white text-navy-950 border-gray-200 hover:border-blue-600"}`}>
            <Icon className={`w-5 h-5 mb-2 ${selected ? "text-cyan-400" : "text-blue-600"}`} />
            <span className="font-semibold text-sm block">{item.title}</span>
          </button>;
        })}
      </div>

      <section role="tabpanel" className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="bg-navy-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row gap-5 justify-between">
          <div><h2 className="text-2xl font-bold">{current.title}</h2><p className="text-gray-300 mt-2 max-w-2xl">{current.description}</p></div>
          <span className="self-start rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 text-xs font-mono text-cyan-300">{status}</span>
        </div>
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-xl bg-gray-50 border border-gray-200 p-5 min-h-64">
            {active === "qa" && <QaPreview agent={agent} setAgent={setAgent} completed={runCount > 0} />}
            {active === "data" && <DataPreview completed={runCount > 0} />}
            {active === "assistant" && <AssistantPreview query={query} setQuery={setQuery} completed={runCount > 0} />}
            {active === "attendance" && <AttendancePreview completed={runCount > 0} />}
            {active === "automation" && <AutomationPreview completed={runCount > 0} />}
          </div>
          <aside className="rounded-xl border border-gray-200 p-5 space-y-5">
            <div><p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Demo status</p><p className="mt-1 font-semibold text-navy-950">{status}</p><p className="mt-1 text-sm text-gray-600">{runCount} local {runCount === 1 ? "run" : "runs"} this session</p></div>
            <button onClick={runDemo} className="w-full min-h-11 rounded-btn bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2"><Play className="w-4 h-4" />{current.action}</button>
            <button onClick={resetDemo} className="w-full min-h-11 rounded-btn border border-gray-300 hover:border-gray-400 text-navy-950 font-semibold text-sm inline-flex items-center justify-center gap-2"><RefreshCw className="w-4 h-4" />Reset demonstration</button>
            <Link href="/start-a-project" className="w-full min-h-11 rounded-btn bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm inline-flex items-center justify-center">Discuss Your Project</Link>
          </aside>
        </div>
      </section>
    </div>
  );
}

function QaPreview({ agent, setAgent, completed }: { agent: string; setAgent: (value: string) => void; completed: boolean }) {
  return <div className="space-y-5"><div className="flex flex-wrap justify-between gap-3"><div><h3 className="font-bold text-navy-950">Sample quality overview</h3><p className="text-sm text-gray-600">Illustrative evaluation records only.</p></div><label className="text-sm font-medium text-navy-950">Agent <select value={agent} onChange={(event) => setAgent(event.target.value)} className="ml-2 rounded-md border border-gray-300 p-2"><option>All agents</option><option>Ayesha Khan</option><option>Bilal Shah</option></select></label></div><div className="grid grid-cols-3 gap-3"><Metric label="Average score" value={completed ? "91%" : "--"} /><Metric label="Evaluations" value="24" /><Metric label="Coaching due" value="3" /></div><div className="rounded-lg bg-white border border-gray-200 p-4 text-sm"><strong>{agent}</strong><br /><span className="text-gray-600">Greeting, verification, resolution, and compliance are scored in this local sample.</span></div></div>;
}
function DataPreview({ completed }: { completed: boolean }) { return <div className="space-y-5"><h3 className="font-bold text-navy-950">Bronze → Silver → Gold pipeline</h3><div className="grid grid-cols-3 gap-3">{[["Bronze", "120 records"], ["Silver", completed ? "112 valid" : "Waiting"], ["Gold", completed ? "108 curated" : "Waiting"]].map(([stage, value]) => <div key={stage} className="rounded-lg bg-white border border-gray-200 p-4"><p className="font-semibold text-blue-600">{stage}</p><p className="text-sm text-gray-600 mt-2">{value}</p></div>)}</div><p className="text-sm text-gray-600">Sample validation detects 5 duplicate records and 3 records with missing required fields.</p></div>; }
function AssistantPreview({ query, setQuery, completed }: { query: string; setQuery: (value: string) => void; completed: boolean }) { return <div className="space-y-4"><h3 className="font-bold text-navy-950">Local knowledge-base demonstration</h3><div className="flex gap-2"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ask about the sample QA policy" className="min-h-11 flex-1 rounded-md border border-gray-300 px-3" aria-label="Sample document question" /><button onClick={() => setQuery("When is coaching assigned?")} className="rounded-md border border-gray-300 px-3 text-sm font-semibold">Suggested question</button></div>{completed && <div className="rounded-lg bg-white border border-gray-200 p-4 text-sm text-gray-700"><strong>Answer</strong><p className="mt-2">{assistantAnswer}</p><p className="mt-3 text-xs text-blue-600">Source: Sample QA Policy, section 3.2</p></div>}</div>; }
function AttendancePreview({ completed }: { completed: boolean }) { return <div className="space-y-5"><h3 className="font-bold text-navy-950">Synthetic attendance synchronisation</h3><div className="rounded-lg bg-white border border-gray-200 p-4 text-sm"><div className="flex justify-between"><span>Employee</span><strong>Sample Employee 014</strong></div><div className="flex justify-between mt-3"><span>Check-in</span><strong>09:02</strong></div><div className="flex justify-between mt-3"><span>Sync status</span><strong className={completed ? "text-success" : "text-gray-500"}>{completed ? "Synced locally" : "Awaiting simulation"}</strong></div></div><p className="text-sm text-gray-600">No Odoo account or attendance device is contacted by this demonstration.</p></div>; }
function AutomationPreview({ completed }: { completed: boolean }) { const stages = ["Capture request", "Validate fields", "Assign owner", "Prepare notification"]; return <div className="space-y-5"><h3 className="font-bold text-navy-950">Sample lead-routing workflow</h3><div className="space-y-2">{stages.map((stage, index) => <div key={stage} className="flex items-center gap-3 rounded-lg bg-white border border-gray-200 p-3 text-sm"><span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${completed ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>{index + 1}</span>{stage}</div>)}</div>{completed && <p className="text-sm text-success font-medium">Illustrative result: the sample workflow completed four local processing stages.</p>}</div>; }
function Metric({ label, value }: { label: string; value: string }) { return <div className="rounded-lg bg-white border border-gray-200 p-3"><p className="text-xs text-gray-500">{label}</p><p className="text-xl font-bold text-navy-950 mt-1">{value}</p></div>; }
