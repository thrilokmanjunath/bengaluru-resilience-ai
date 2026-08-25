"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import MapLibreView from "@/components/map/MapLibreView";
import { Marker } from "react-map-gl/maplibre";
import { Activity, ShieldAlert, Droplets, Wind, ChevronRight, Zap } from "lucide-react";

export default function CommandCenter() {
  const [currentTime, setCurrentTime] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' })), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-screen bg-[#0a0f1a] flex text-slate-300 font-sans overflow-hidden selection:bg-cyan-500/30">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 shrink-0 z-10 relative">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-tight">Command Center</h1>
            <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] uppercase font-bold rounded-full tracking-wider">Demo Mode</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            {isClient && <span className="font-mono text-slate-400">{currentTime}</span>}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-bold text-emerald-400 text-[10px] uppercase tracking-wider">Live</span>
            </div>
          </div>
        </header>

        {/* Layout Grid */}
        <div className="flex-1 p-4 lg:p-6 overflow-auto flex flex-col gap-6">
          
          {/* Top Section: Map (Main focus) */}
          <div className="h-[50vh] min-h-[400px] border border-white/10 rounded-2xl bg-[#0f172a] shadow-2xl relative overflow-hidden flex flex-col">
            <MapLibreView>
              {/* Demo Markers */}
              <Marker longitude={77.6245} latitude={12.9352}> {/* Koramangala */}
                <div className="relative flex h-8 w-8 items-center justify-center cursor-pointer group">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-50"></span>
                  <div className="relative inline-flex items-center justify-center rounded-full h-4 w-4 bg-red-500 shadow-[0_0_15px_rgba(239,68,68,1)] border-2 border-[#0a0f1a]"></div>
                </div>
              </Marker>
              <Marker longitude={77.6688} latitude={12.9250}> {/* Bellandur */}
                <div className="relative flex h-8 w-8 items-center justify-center cursor-pointer group">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-50"></span>
                  <div className="relative inline-flex items-center justify-center rounded-full h-4 w-4 bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,1)] border-2 border-[#0a0f1a]"></div>
                </div>
              </Marker>
            </MapLibreView>
          </div>

          {/* Bottom Section: Telemetry & Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 shrink-0">
            
            {/* Risk Metrics */}
            <div className="col-span-1 lg:col-span-1 space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">City Pulse</h3>
              <MetricBox title="Resilience Index" value="78" trend="Declining" icon={<Activity className="w-5 h-5 text-amber-400" />} color="border-amber-500/20 bg-amber-500/5" />
              <MetricBox title="Flood Probability" value="High" trend="Koramangala, Bellandur" icon={<Droplets className="w-5 h-5 text-red-400" />} color="border-red-500/20 bg-red-500/5" />
            </div>

            {/* Active Alerts */}
            <div className="col-span-1 lg:col-span-1 space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Active Alerts</h3>
              <div className="bg-[#0f172a] border border-white/5 p-4 rounded-2xl h-full space-y-3 flex flex-col">
                <AlertItem severity="Critical" location="South Zone" desc="Drainage capacity exceeded" time="2m ago" />
                <AlertItem severity="Warning" location="ORR" desc="Traffic speed < 5kmph" time="12m ago" />
              </div>
            </div>

            {/* AI Insight */}
            <div className="col-span-1 lg:col-span-2 space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">AI Insight</h3>
              <div className="bg-[#1e293b]/50 border border-white/10 p-5 rounded-2xl h-full relative overflow-hidden backdrop-blur-sm flex flex-col justify-center">
                <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-purple-500/10 rounded-xl shrink-0 mt-1">
                    <Wind className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Precipitation Anomaly Detected</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Current rainfall intensity (22mm/hr) in Koramangala exceeds historical 95th percentile. 
                      Coupled with existing soil saturation, the LSTM ensemble predicts a 78% probability of severe waterlogging within the next 45 minutes.
                    </p>
                    <button className="mt-4 text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1">
                      View Evidence <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

function MetricBox({ title, value, trend, icon, color }: { title: string, value: string, trend: string, icon: React.ReactNode, color: string }) {
  return (
    <div className={`p-4 rounded-2xl border ${color} bg-[#0f172a] flex items-center gap-4`}>
      <div className="p-3 bg-white/5 rounded-xl">{icon}</div>
      <div>
        <h4 className="text-xs font-medium text-slate-400">{title}</h4>
        <div className="text-xl font-bold text-white tracking-tight">{value}</div>
        <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mt-0.5">{trend}</div>
      </div>
    </div>
  );
}

function AlertItem({ severity, location, desc, time }: { severity: string, location: string, desc: string, time: string }) {
  const isCritical = severity.toLowerCase() === 'critical';
  return (
    <div className="flex gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
      <div className="mt-0.5">
        <Zap className={`w-4 h-4 ${isCritical ? 'text-red-500' : 'text-amber-500'}`} />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${isCritical ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}>
            {severity}
          </span>
          <span className="text-[10px] text-slate-500 font-mono">{time}</span>
        </div>
        <div className="text-xs font-semibold text-white mt-1">{location}</div>
        <div className="text-[11px] text-slate-400 leading-tight mt-0.5">{desc}</div>
      </div>
    </div>
  );
}
