import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Settings, ShieldAlert } from "lucide-react";

export default function MethodologyPage() {
  return (
    <div className="h-screen bg-[#0a0f1a] flex text-slate-300 font-sans overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-auto">
        <header className="h-16 bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 flex items-center px-6 shrink-0 z-10 sticky top-0">
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Settings className="text-cyan-400 w-5 h-5" />
            Methodology & Architecture
          </h1>
        </header>

        <div className="p-6 max-w-4xl mx-auto w-full py-10">
          
          <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-2xl mb-10 flex gap-4">
            <ShieldAlert className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <h3 className="text-amber-500 font-bold mb-1">Important Disclaimer</h3>
              <p className="text-amber-500/80 text-sm leading-relaxed">
                BLR Resilience AI is a research and educational prototype. It is NOT an official emergency-warning system. 
                Predictions are generated for decision-support modeling and must not be used for critical life-safety decisions.
              </p>
            </div>
          </div>

          <div className="space-y-12">
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">System Pipeline</h2>
              <div className="font-mono text-sm text-cyan-300/80 bg-[#0f172a] p-8 rounded-2xl border border-white/10 shadow-xl space-y-4">
                <div className="flex items-center gap-4"><span className="w-24 text-slate-500 text-right">Step 1</span> <span className="text-white">Data Ingestion (APIs, Telemetry)</span></div>
                <div className="flex items-center gap-4"><span className="w-24 text-slate-500 text-right">Step 2</span> <span className="text-white">Cleaning & Temporal Normalization</span></div>
                <div className="flex items-center gap-4"><span className="w-24 text-slate-500 text-right">Step 3</span> <span className="text-white">Feature Engineering (Spatial Grids)</span></div>
                <div className="flex items-center gap-4"><span className="w-24 text-slate-500 text-right">Step 4</span> <span className="text-emerald-400 font-bold">Model Inference (LSTM Ensemble)</span></div>
                <div className="flex items-center gap-4"><span className="w-24 text-slate-500 text-right">Step 5</span> <span className="text-white">Risk Scoring & Thresholding</span></div>
                <div className="flex items-center gap-4"><span className="w-24 text-slate-500 text-right">Step 6</span> <span className="text-white">Validation & Confidence Bounds</span></div>
                <div className="flex items-center gap-4"><span className="w-24 text-slate-500 text-right">Step 7</span> <span className="text-cyan-400 font-bold">Geospatial Visualization</span></div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Risk Engine & Confidence</h2>
              <div className="prose prose-invert max-w-none text-slate-300">
                <p>
                  The core of the Resilience AI platform is a unified risk engine that produces localized risk scores for various urban threats (flooding, traffic stress, air quality anomalies). 
                </p>
                <p>
                  Every risk output from our backend contains an explicit <strong>confidence interval</strong>. We do not present predictions as guaranteed facts. If sensor data drops or historical baselines are thin for a specific hex-grid, the confidence score drops proportionally.
                </p>
                <ul className="mt-4 space-y-2">
                  <li><strong>Normal (Score 0-30):</strong> Standard urban operations. No significant anomalies detected.</li>
                  <li><strong>Watch (Score 31-60):</strong> Deviations from base-rate detected. Requires monitoring.</li>
                  <li><strong>Warning (Score 61-80):</strong> High probability of localized disruption.</li>
                  <li><strong>Critical (Score 81-100):</strong> Extreme disruption occurring or imminent.</li>
                </ul>
              </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}
