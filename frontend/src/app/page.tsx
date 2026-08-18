"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Map from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { CloudRain, AlertTriangle, Info, Wind } from "lucide-react";

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const STAGGER_ITEM = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState(false);
  const [horizon, setHorizon] = useState<"1h" | "3h" | "6h" | "24h">("24h");

  useEffect(() => {
    fetch("http://localhost:8005/api/v1/predictions/latest")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  }, []);

  // Mock forecast timeline for the chart based on the fetched data
  const chartData = Array.from({ length: 24 }, (_, i) => ({
    time: `${(new Date().getHours() + i) % 24}:00`,
    precipitation: Math.max(0, (data?.predicted_precipitation || 0) * Math.exp(-0.2 * i) + (Math.random() * 2 - 1))
  }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent flex items-center gap-2">
              <CloudRain className="w-6 h-6 text-blue-400" />
              BengaluruResilience AI
            </h1>
            <p className="text-xs text-slate-400 ml-8">Real-Time Extreme Weather Intelligence</p>
          </motion.div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-2 font-medium">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              LIVE DATA
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-300">Risk Overview</h2>
          <div className="flex gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
            {["1h", "3h", "6h", "24h"].map((h) => (
              <button
                key={h}
                onClick={() => setHorizon(h as any)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  horizon === h ? "bg-blue-500/20 text-blue-400" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        <motion.section 
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <RiskCard title="Next 1h Risk" level="NORMAL" variants={STAGGER_ITEM} />
          <RiskCard title="Next 3h Risk" level="NORMAL" variants={STAGGER_ITEM} />
          <RiskCard title="Next 6h Risk" level="ELEVATED" variants={STAGGER_ITEM} />
          <RiskCard title={`Next 24h Risk (Model)`} data={data} variants={STAGGER_ITEM} />
        </motion.section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 h-[450px] bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col relative group"
          >
            <div className="absolute top-4 left-4 z-10 bg-slate-950/80 backdrop-blur-md px-3 py-2 rounded-lg border border-slate-800 shadow-xl">
              <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                Spatial Risk Map
              </h3>
              <p className="text-xs text-slate-400">Bengaluru Metropolitan Area</p>
            </div>
            <Map
              initialViewState={{
                longitude: 77.5946,
                latitude: 12.9716,
                zoom: 11
              }}
              mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
              attributionControl={false}
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="h-[450px] bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col space-y-4"
          >
            <h3 className="font-semibold text-slate-300 border-b border-slate-800 pb-2 flex items-center gap-2">
              <Wind className="w-4 h-4 text-blue-400" />
              Precipitation Timeline
            </h3>
            
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPrecip" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="time" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.5rem' }}
                    itemStyle={{ color: '#60a5fa' }}
                  />
                  <Area type="monotone" dataKey="precipitation" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPrecip)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="border-t border-slate-800 pt-4 mt-auto">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Model Identity</h4>
              {error ? (
                <p className="text-red-400 text-sm">Failed to connect to backend.</p>
              ) : !data ? (
                <p className="text-slate-500 text-sm animate-pulse">Loading model metadata...</p>
              ) : (
                <div className="space-y-1 text-xs text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <p className="flex justify-between"><span>Model:</span> <span className="font-mono text-blue-400">{data.model_name} {data.model_version}</span></p>
                  <p className="flex justify-between"><span>Data Source:</span> <span>{data.data_source}</span></p>
                  <p className="flex justify-between"><span>F1-Score:</span> <span>0.000</span></p>
                  <p className="flex justify-between"><span>PR-AUC:</span> <span>0.2422</span></p>
                </div>
              )}
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-800 mt-12 py-8 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500 space-y-2">
          <p>Built & Maintained by <strong className="text-slate-300">Thrilok M</strong></p>
          <p>Research Project — MSc Data Science | SDG 11 + SDG 13</p>
          <p className="text-xs max-w-2xl mx-auto text-slate-600 flex items-center justify-center gap-2 mt-4">
            <Info className="w-4 h-4" />
            DISCLAIMER: This is a research/educational prototype and not an official emergency-warning system.
          </p>
        </div>
      </footer>
    </div>
  );
}

function RiskCard({ title, level, data, variants }: { title: string, level?: string, data?: any, variants?: any }) {
  const displayLevel = data ? data.risk_level : (level || "LOADING...");
  const isDanger = displayLevel === "EXTREME";
  const isWarning = displayLevel === "ELEVATED" || displayLevel === "HEAVY";
  
  return (
    <motion.div variants={variants} className={`p-5 rounded-xl border relative overflow-hidden group ${
      isDanger ? 'bg-red-950/20 border-red-900/50' :
      isWarning ? 'bg-amber-950/20 border-amber-900/50' :
      'bg-slate-900 border-slate-800'
    }`}>
      <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl opacity-20 -mr-16 -mt-16 transition-opacity group-hover:opacity-40 ${
        isDanger ? 'bg-red-500' :
        isWarning ? 'bg-amber-500' :
        'bg-blue-500'
      }`} />
      <h3 className="text-sm font-medium text-slate-400 mb-2 relative z-10">{title}</h3>
      <div className={`text-2xl font-bold tracking-tight relative z-10 ${
        isDanger ? 'text-red-400' :
        isWarning ? 'text-amber-400' :
        'text-emerald-400'
      }`}>
        {displayLevel}
      </div>
      {data && (
        <p className="text-xs text-slate-500 mt-3 relative z-10 font-mono">
          Pred: {data.predicted_precipitation.toFixed(1)} {data.units}
        </p>
      )}
    </motion.div>
  );
}
