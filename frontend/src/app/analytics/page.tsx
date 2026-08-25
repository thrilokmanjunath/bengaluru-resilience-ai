"use client";
import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import { BarChart3, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function AnalyticsPage() {
  
  const mockData = [
    { name: "Koramangala", incidents: 42 },
    { name: "HSR Layout", incidents: 38 },
    { name: "Bellandur", incidents: 55 },
    { name: "Whitefield", incidents: 30 },
    { name: "Indiranagar", incidents: 18 },
    { name: "Majestic", incidents: 25 },
  ];

  return (
    <div className="h-screen bg-[#0a0f1a] flex text-slate-300 font-sans overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-auto">
        <header className="h-16 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 flex items-center px-6 shrink-0 z-10 sticky top-0">
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="text-cyan-400 w-5 h-5" />
            Historical Analytics
          </h1>
          <span className="ml-4 px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] uppercase font-bold rounded-full tracking-wider">Demo Mode</span>
        </header>

        <div className="p-6 max-w-6xl mx-auto w-full space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0f172a] p-6 rounded-2xl border border-white/5 text-center">
              <div className="text-sm text-slate-500 mb-1">Total Anomalies (30d)</div>
              <div className="text-4xl font-bold text-white">1,204</div>
            </div>
            <div className="bg-[#0f172a] p-6 rounded-2xl border border-white/5 text-center">
              <div className="text-sm text-slate-500 mb-1">High Risk Correlation</div>
              <div className="text-4xl font-bold text-white">0.82</div>
            </div>
            <div className="bg-[#0f172a] p-6 rounded-2xl border border-white/5 text-center">
              <div className="text-sm text-slate-500 mb-1">Model Accuracy (RMSE)</div>
              <div className="text-4xl font-bold text-white">4.12</div>
            </div>
          </div>

          <div className="bg-[#0f172a] border border-white/5 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-bold text-white mb-6">Historical Incident Frequency by Zone (30 Days)</h2>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff0a" />
                  <XAxis dataKey="name" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} dx={-10} />
                  <Tooltip 
                    contentStyle={{backgroundColor:'#0f172a', borderRadius:'12px', border:'1px solid rgba(255,255,255,0.1)', color: '#f8fafc'}}
                    itemStyle={{color: '#e2e8f0'}}
                    cursor={{fill: '#ffffff05'}}
                  />
                  <Bar dataKey="incidents" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
