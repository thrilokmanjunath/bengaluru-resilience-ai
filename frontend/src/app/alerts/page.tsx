"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { ShieldAlert, Zap, AlertTriangle, Info, Clock, Activity } from "lucide-react";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/alerts")
      .then(res => res.json())
      .then(data => {
        setAlerts(data.alerts);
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
            <ShieldAlert className="text-amber-500 w-5 h-5" />
            Live Alerts Engine
          </h1>
          <span className="ml-4 px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] uppercase font-bold rounded-full tracking-wider">Demo Mode</span>
        </header>

        <div className="p-6 max-w-5xl mx-auto w-full space-y-6">
          {loading ? (
            <div className="animate-pulse space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 bg-white/5 rounded-2xl"></div>
              ))}
            </div>
          ) : alerts.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No active alerts. System nominal.</p>
            </div>
          ) : (
            alerts.map((alert: any) => (
              <AlertCard key={alert.id} alert={alert} />
            ))
          )}
        </div>
      </main>
    </div>
  );
}

function AlertCard({ alert }: { alert: any }) {
  const isCritical = alert.severity === "CRITICAL";
  const isHigh = alert.severity === "HIGH";
  const color = isCritical ? "red" : isHigh ? "amber" : "cyan";
  const bgClass = isCritical ? "bg-red-500/5 border-red-500/20" : isHigh ? "bg-amber-500/5 border-amber-500/20" : "bg-cyan-500/5 border-cyan-500/20";
  const textClass = isCritical ? "text-red-500" : isHigh ? "text-amber-500" : "text-cyan-500";
  
  return (
    <div className={`p-6 rounded-2xl border ${bgClass} backdrop-blur-sm relative overflow-hidden`}>
      <div className={`absolute top-0 left-0 w-1 h-full bg-${color}-500`}></div>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 bg-${color}-500/10 rounded-xl`}>
            {isCritical ? <Zap className={`w-5 h-5 ${textClass}`} /> : <AlertTriangle className={`w-5 h-5 ${textClass}`} />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border bg-${color}-500/10 border-${color}-500/20 ${textClass}`}>
                {alert.severity}
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{alert.risk_type} Risk</span>
            </div>
            <h3 className="text-lg font-bold text-white mt-1">{alert.location}</h3>
          </div>
        </div>
        <div className="flex items-center gap-1 text-slate-500 text-sm font-mono">
          <Clock className="w-4 h-4" />
          {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
      
      <div className="pl-14 space-y-4">
        <p className="text-slate-300 text-sm leading-relaxed">{alert.explanation}</p>
        <div className="bg-[#0f172a] border border-white/5 rounded-xl p-4 flex flex-col gap-2">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Recommended Action</div>
          <div className="text-sm font-medium text-slate-200">{alert.recommended_action}</div>
        </div>
        <div className="flex gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> Confidence: {(alert.confidence * 100).toFixed(0)}%</span>
          <span className="flex items-center gap-1"><Info className="w-3 h-3" /> Source: {alert.source}</span>
        </div>
      </div>
    </div>
  );
}

function CheckCircle({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
