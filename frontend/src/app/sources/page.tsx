"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Database, CheckCircle2, XCircle, AlertCircle, RefreshCw, FileText } from "lucide-react";

export default function SourcesPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/sources")
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="h-screen bg-[#0a0f1a] flex text-slate-300 font-sans overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-auto">
        <header className="h-16 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 flex items-center px-6 shrink-0 z-10 sticky top-0">
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Database className="text-cyan-400 w-5 h-5" />
            Data Sources & Ingestion
          </h1>
          <span className="ml-4 px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] uppercase font-bold rounded-full tracking-wider">Demo Mode</span>
        </header>

        <div className="p-6 max-w-6xl mx-auto w-full space-y-6">
          <p className="text-slate-400 max-w-3xl">
            Resilience AI relies on a combination of real-time telemetry, public APIs, and government open data. 
            Below is the live status of our ingestion pipelines.
          </p>

          <div className="bg-[#0f172a] border border-white/5 rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-[11px] text-slate-500 uppercase tracking-wider bg-white/5 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Source / Pipeline</th>
                    <th className="px-6 py-4 font-semibold">Type</th>
                    <th className="px-6 py-4 font-semibold">Coverage</th>
                    <th className="px-6 py-4 font-semibold">Refresh Rate</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold text-right">Last Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-500">Loading sources...</td>
                    </tr>
                  ) : (
                    data?.sources.map((src: any) => (
                      <tr key={src.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Database className="w-4 h-4 text-cyan-500" />
                            <span className="font-semibold text-white">{src.name}</span>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                            <FileText className="w-3 h-3" /> {src.license}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-400">{src.type}</td>
                        <td className="px-6 py-4 text-slate-400">{src.coverage}</td>
                        <td className="px-6 py-4">
                          <span className="flex items-center gap-1 text-slate-400">
                            <RefreshCw className="w-3 h-3" /> {src.refresh_interval}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={src.status} />
                        </td>
                        <td className="px-6 py-4 text-right text-slate-500 font-mono text-xs">
                          {new Date(src.last_updated).toLocaleTimeString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'Healthy' || status === 'Active') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
        <CheckCircle2 className="w-3.5 h-3.5" />
        Healthy
      </span>
    );
  }
  if (status === 'Degraded') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-amber-500/10 text-amber-400 text-xs font-medium border border-amber-500/20">
        <AlertCircle className="w-3.5 h-3.5" />
        Degraded
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-red-500/10 text-red-400 text-xs font-medium border border-red-500/20">
      <XCircle className="w-3.5 h-3.5" />
      Offline
    </span>
  );
}
