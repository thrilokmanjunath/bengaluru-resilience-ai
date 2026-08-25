import React from "react";
import Link from "next/link";
import { CloudRain, Map as MapIcon, BarChart3, LayoutDashboard, Database, Settings, ShieldAlert, Lightbulb } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#0a0f1a] border-r border-white/5 hidden md:flex flex-col text-slate-300">
      <div className="h-16 flex items-center px-6 border-b border-white/5 bg-[#0a0f1a]">
        <CloudRain className="w-6 h-6 text-cyan-400 mr-2" />
        <Link href="/" className="font-bold text-lg tracking-tight text-white hover:text-cyan-400 transition-colors">
          Resilience AI
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        <NavItem href="/dashboard" icon={<LayoutDashboard className="w-5 h-5"/>} label="Overview" active />
        <NavItem href="/forecast" icon={<MapIcon className="w-5 h-5"/>} label="Geospatial Map" />
        <NavItem href="/alerts" icon={<ShieldAlert className="w-5 h-5"/>} label="Live Alerts" />
        <NavItem href="/analytics" icon={<BarChart3 className="w-5 h-5"/>} label="Analytics" />
        <NavItem href="/insights" icon={<Lightbulb className="w-5 h-5"/>} label="AI Insights" />
        <NavItem href="/sources" icon={<Database className="w-5 h-5"/>} label="Data Sources" />
      </nav>
      <div className="p-4 border-t border-white/5">
        <NavItem href="/methodology" icon={<Settings className="w-5 h-5"/>} label="Methodology" />
      </div>
    </aside>
  );
}

function NavItem({ href, icon, label, active }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link href={href} className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-xl transition-all ${active ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent'}`}>
      <span className={`mr-3 ${active ? 'text-cyan-400' : 'text-slate-500'}`}>{icon}</span>
      {label}
    </Link>
  );
}
