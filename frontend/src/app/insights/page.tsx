"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Lightbulb, Database, Server, Activity, ArrowRight, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

export default function InsightsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/insights")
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
            <Lightbulb className="text-purple-400 w-5 h-5" />
            AI Intelligence & Evidence
          </h1>
          <span className="ml-4 px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] uppercase font-bold rounded-full tracking-wider">Demo Mode</span>
        </header>

        <div className="p-6 max-w-5xl mx-auto w-full space-y-8">
          
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-6 flex items-start gap-4 backdrop-blur-sm">
            <div className="p-3 bg-purple-500/20 rounded-xl shrink-0">
              <Server className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white mb-2">Evidence-Based Generation</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Insights are automatically synthesized by our inference engine using live telemetry, historical base-rates, and multi-modal weather models. 
                Every claim made below is traceable directly to underlying data sources.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {loading ? (
               <div className="animate-pulse space-y-4">
                 <div className="h-48 bg-white/5 rounded-2xl"></div>
                 <div className="h-48 bg-white/5 rounded-2xl"></div>
               </div>
            ) : (
              data?.insights.map((insight: any) => (
                <InsightCard key={insight.id} insight={insight} />
              ))
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

function InsightCard({ insight }: { insight: any }) {
  return (
    <div className="bg-[#0f172a] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
      <div className="px-6 py-4 border-b border-white/5 bg-gradient-to-r from-purple-500/5 to-transparent">
        <h3 className="text-xl font-bold text-white">{insight.title}</h3>
      </div>
      
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">AI Interpretation</div>
          <p className="text-slate-300 text-sm leading-relaxed mb-6">
            "{insight.interpretation}"
          </p>
          
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Sources Utilized</div>
          <div className="flex flex-wrap gap-2">
            {insight.data_sources.map((src: string, i: number) => (
              <span key={i} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Database className="w-3 h-3" />
                {src}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Supporting Evidence</div>
          <div className="space-y-3">
            {insight.evidence.map((ev: any, i: number) => (
              <div key={i} className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-slate-300">{ev.metric}</div>
                  <div className="text-xs text-slate-500 mt-1">Confidence Score: {ev.score}/100</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="text-lg font-bold text-white">{ev.value}</div>
                  <TrendIndicator trend={ev.trend} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendIndicator({ trend }: { trend: string }) {
  if (trend === 'up') return <span className="flex items-center text-xs font-semibold text-amber-500"><ArrowUpRight className="w-3 h-3 mr-0.5" /> Increasing</span>;
  if (trend === 'down') return <span className="flex items-center text-xs font-semibold text-emerald-500"><ArrowDownRight className="w-3 h-3 mr-0.5" /> Decreasing</span>;
  return <span className="flex items-center text-xs font-semibold text-slate-500"><Minus className="w-3 h-3 mr-0.5" /> Stable</span>;
}
