"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { CloudRain, Map as MapIcon, Activity } from "lucide-react";

export default function ForecastPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/forecast")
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
            <CloudRain className="text-cyan-400 w-5 h-5" />
            Predictive Forecast
          </h1>
          <span className="ml-4 px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] uppercase font-bold rounded-full tracking-wider">Demo Mode</span>
        </header>

        <div className="p-6 max-w-6xl mx-auto w-full space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <ForecastSummaryCard title="Next 1 Hour" precip="2.4 mm" risk="Moderate" />
            <ForecastSummaryCard title="Next 3 Hours" precip="15.2 mm" risk="High" />
            <ForecastSummaryCard title="Next 6 Hours" precip="45.0 mm" risk="Critical" />
            <ForecastSummaryCard title="Next 24 Hours" precip="68.5 mm" risk="Elevated" />
          </div>

          <div className="bg-[#0f172a] border border-white/5 rounded-2xl shadow-xl overflow-hidden p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-white">24-Hour Precipitation Trajectory</h2>
              <p className="text-sm text-slate-500">{data?.summary || "Loading ensemble model output..."}</p>
            </div>
            
            <div className="h-[400px] w-full relative">
              {loading ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Activity className="w-8 h-8 text-cyan-500 animate-spin" />
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data?.trajectory || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPrecip" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff0a" />
                    <XAxis 
                      dataKey="offset_hours" 
                      stroke="#475569" 
                      fontSize={11} 
                      tickFormatter={(val) => `+${val}h`} 
                      tickLine={false} 
                      axisLine={false} 
                      dy={10} 
                    />
                    <YAxis 
                      yAxisId="left"
                      stroke="#475569" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                      dx={-10} 
                      unit="mm"
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      stroke="#475569" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                      dx={10} 
                    />
                    <Tooltip 
                      contentStyle={{backgroundColor:'#0f172a', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)', color: '#f8fafc'}}
                      itemStyle={{color: '#e2e8f0'}}
                    />
                    <Area yAxisId="left" type="monotone" dataKey="precipitation_mm" name="Precipitation (mm)" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorPrecip)" />
                    <Area yAxisId="right" type="monotone" dataKey="risk_score" name="Risk Score" stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorRisk)" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function ForecastSummaryCard({ title, precip, risk }: { title: string, precip: string, risk: string }) {
  const isCritical = risk === "Critical" || risk === "High";
  return (
    <div className="p-5 rounded-2xl border border-white/5 bg-[#0f172a] shadow-lg">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">{title}</h3>
      <div className="flex justify-between items-end">
        <div>
          <div className="text-xs text-slate-400 mb-1">Precipitation</div>
          <div className="text-2xl font-bold text-white">{precip}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-400 mb-1">Risk Level</div>
          <div className={`text-sm font-bold uppercase tracking-wider ${isCritical ? 'text-red-400' : 'text-amber-400'}`}>{risk}</div>
        </div>
      </div>
    </div>
  );
}
