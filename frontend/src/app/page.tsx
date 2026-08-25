import Link from "next/link";
import { CloudRain, ShieldAlert, Activity, Droplets, Wind, Zap, Server, ChevronRight, BarChart3, Database } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1a] text-slate-300 font-sans flex flex-col selection:bg-cyan-500/30">
      
      {/* Navbar */}
      <header className="h-20 flex items-center justify-between px-8 lg:px-16 border-b border-white/5 bg-[#0a0f1a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <CloudRain className="w-8 h-8 text-cyan-400" />
          <span className="font-bold text-2xl tracking-tighter text-white">
            Resilience <span className="text-cyan-400">AI</span>
          </span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="/dashboard" className="hover:text-cyan-400 transition-colors">Command Center</Link>
          <Link href="/alerts" className="hover:text-emerald-400 transition-colors">Live Pulse</Link>
          <Link href="/insights" className="hover:text-cyan-400 transition-colors">Intelligence</Link>
          <Link href="/methodology" className="hover:text-cyan-400 transition-colors">Methodology</Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 border-b border-white/5">
          {/* Simulated Geospatial Visualization Background */}
          <div className="absolute inset-0 z-0 overflow-hidden opacity-40 mix-blend-screen pointer-events-none flex items-center justify-center">
            {/* Dark Map Representation */}
            <div className="w-[120%] h-[120%] bg-[url('https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json')] bg-center bg-cover opacity-20 scale-110 rotate-[-2deg] blur-[2px]" />
            <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_20px_rgba(239,68,68,1)] animate-ping" />
            <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_20px_rgba(6,182,212,1)] animate-ping" />
            <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-amber-500 rounded-full shadow-[0_0_20px_rgba(245,158,11,1)] animate-pulse" />
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>

          <div className="relative z-10 text-center max-w-5xl mx-auto space-y-8 mt-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-800/50 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Bengaluru Urban Intelligence Active
            </div>
            
            <h1 className="text-5xl md:text-8xl font-extrabold text-white tracking-tighter leading-[1.05]">
              See Bengaluru before <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-500">Bengaluru feels it.</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
              A real-time urban intelligence platform for detecting, understanding and forecasting resilience risks across Bengaluru.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-10">
              <Link 
                href="/dashboard"
                className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(6,182,212,0.5)] flex items-center gap-2 group"
              >
                <Activity className="w-5 h-5" />
                Launch Command Center
              </Link>
              <Link 
                href="/insights"
                className="px-8 py-4 rounded-xl bg-[#1e293b]/50 hover:bg-[#1e293b] text-white font-semibold text-lg border border-white/10 transition-all backdrop-blur-sm flex items-center gap-2"
              >
                Explore Intelligence
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* LIVE CITY PULSE */}
        <section className="py-24 px-6 border-b border-white/5 bg-[#0a0f1a]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Live City Pulse</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Real-time telemetry and risk assessment across critical urban dimensions.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <PulseCard title="Resilience Index" value="84/100" trend="Stable" icon={<Activity className="text-emerald-400" />} color="border-emerald-500/20 bg-emerald-500/5" />
              <PulseCard title="Flood Risk" value="Elevated" trend="South Zone" icon={<Droplets className="text-amber-400" />} color="border-amber-500/20 bg-amber-500/5" />
              <PulseCard title="Traffic Stress" value="High" trend="ORR Corridor" icon={<Zap className="text-rose-400" />} color="border-rose-500/20 bg-rose-500/5" />
              <PulseCard title="AQI Anomaly" value="Normal" trend="No deviations" icon={<Wind className="text-cyan-400" />} color="border-cyan-500/20 bg-cyan-500/5" />
            </div>
          </div>
        </section>

        {/* INTELLIGENCE ENGINE & AI INSIGHT */}
        <section className="py-24 px-6 border-b border-white/5 bg-slate-900/20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">The Intelligence Engine</h2>
              <div className="space-y-4 font-mono text-sm text-cyan-300/80 bg-slate-950/80 p-8 rounded-2xl border border-white/10 shadow-2xl">
                <p>DATA <span className="text-slate-500">→</span> INGESTION</p>
                <p className="pl-4 text-slate-500">↓</p>
                <p>NORMALIZATION <span className="text-slate-500">→</span> FEATURE ENGINEERING</p>
                <p className="pl-4 text-slate-500">↓</p>
                <p>AI / ANALYTICS <span className="text-slate-500">→</span> RISK ENGINE</p>
                <p className="pl-4 text-slate-500">↓</p>
                <p className="text-emerald-400 font-bold">GEOSPATIAL INTELLIGENCE <span className="text-slate-500">→</span> ACTIONABLE INSIGHT</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="p-8 rounded-2xl bg-[#1e293b]/50 border border-white/10 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                <div className="flex items-center gap-3 mb-4">
                  <ShieldAlert className="text-amber-500 w-6 h-6" />
                  <h3 className="text-white font-semibold text-xl">AI Insight (Demo)</h3>
                </div>
                <p className="text-slate-300 text-lg leading-relaxed">
                  "Heavy rainfall is increasing flood probability in low-lying zones of South Bengaluru. The combination of intense precipitation (18mm/hr) and historical drainage stress indicates a 72% probability of localized waterlogging within 2 hours."
                </p>
                <div className="mt-6 pt-6 border-t border-white/5 flex gap-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1"><Database className="w-4 h-4" /> Open-Meteo</span>
                  <span className="flex items-center gap-1"><Server className="w-4 h-4" /> LSTM Inference</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* METHODOLOGY & TECH */}
        <section className="py-24 px-6 bg-[#0a0f1a]">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">Transparent Methodology</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <Database className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Data Sources</h3>
                <p className="text-slate-400 text-sm">Aggregating Open-Meteo, local APIs, and infrastructure datasets into a unified spatial format.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <Server className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Feature Engineering</h3>
                <p className="text-slate-400 text-sm">Temporal normalization and spatial clustering prepare raw telemetry for inference.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <BarChart3 className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Risk Scoring</h3>
                <p className="text-slate-400 text-sm">Ensemble scoring with explicitly calculated confidence bounds for all predictions.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-white/10 bg-slate-950 text-sm text-slate-400">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <CloudRain className="w-5 h-5 text-cyan-400" />
              <span className="font-bold text-white">Resilience AI</span>
            </div>
            <p>See Bengaluru before Bengaluru feels it.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              <li><Link href="/dashboard" className="hover:text-cyan-400 transition-colors">Command Center</Link></li>
              <li><Link href="/forecast" className="hover:text-cyan-400 transition-colors">Forecast</Link></li>
              <li><Link href="/alerts" className="hover:text-cyan-400 transition-colors">Alerts</Link></li>
              <li><Link href="/insights" className="hover:text-cyan-400 transition-colors">AI Insights</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Intelligence</h4>
            <ul className="space-y-2">
              <li><Link href="/methodology" className="hover:text-cyan-400 transition-colors">Methodology</Link></li>
              <li><Link href="/sources" className="hover:text-cyan-400 transition-colors">Data Sources</Link></li>
              <li><Link href="/analytics" className="hover:text-cyan-400 transition-colors">Analytics</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Project</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PulseCard({ title, value, trend, icon, color }: { title: string, value: string, trend: string, icon: React.ReactNode, color: string }) {
  return (
    <div className={`p-6 rounded-2xl border ${color} backdrop-blur-sm relative overflow-hidden group`}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-slate-300 font-medium">{title}</h3>
        <div className="p-2 bg-white/5 rounded-xl">{icon}</div>
      </div>
      <div className="mt-4">
        <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        <div className="text-sm mt-1 text-slate-400">{trend}</div>
      </div>
    </div>
  );
}
