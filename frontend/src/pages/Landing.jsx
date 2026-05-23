import React from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Zap, 
  BrainCircuit, 
  TrendingUp, 
  Layers 
} from 'lucide-react';

export default function Landing({ setCurrentPage }) {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background Cyber Glow Grid */}
      <div className="cyber-grid"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-fast"></div>

      <div className="max-w-6xl mx-auto px-4 py-16 relative z-10 space-y-24">
        {/* HERO SECTION */}
        <section className="text-center space-y-6 pt-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 font-mono text-xs tracking-wider uppercase shadow-neon-cyan/5">
            <Zap className="w-3.5 h-3.5" /> Next-Gen Hybrid AI Threat Detection
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Quantum-Assisted <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 text-glow-cyan">
              Financial Fraud Detection
            </span>
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Protecting high-frequency transactions using a hybrid combination of classical XGBoost models and simulated 4-qubit Hilbert Space Quantum Kernels.
          </p>

          <div className="flex justify-center gap-4 pt-6">
            <button 
              onClick={() => setCurrentPage('dashboard')}
              className="px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/35 hover:-translate-y-0.5 active:translate-y-0"
            >
              Enter Threat Center
            </button>
            <button 
              onClick={() => setCurrentPage('live')}
              className="px-8 py-4 rounded-xl font-bold bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 transition-all hover:border-slate-600 hover:-translate-y-0.5"
            >
              Launch Live Stream
            </button>
          </div>
        </section>

        {/* METRICS PREVIEW GLASS BAR */}
        <section className="glass-card rounded-3xl p-8 border border-slate-800 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 blur-3xl rounded-full"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10 divide-x divide-slate-800/80">
            <div className="space-y-1">
              <p className="text-sm font-mono text-slate-500 uppercase tracking-widest">Target Accuracy</p>
              <h3 className="text-4xl font-extrabold text-cyan-400 text-glow-cyan">99.3%</h3>
              <p className="text-xs text-slate-400 font-light">Zero-latency validation</p>
            </div>
            <div className="space-y-1 pl-4">
              <p className="text-sm font-mono text-slate-500 uppercase tracking-widest">QPU Optimizations</p>
              <h3 className="text-4xl font-extrabold text-purple-400 text-glow-purple">16-Dim</h3>
              <p className="text-xs text-slate-400 font-light">ZZFeatureMap Kernel</p>
            </div>
            <div className="space-y-1 pl-4">
              <p className="text-sm font-mono text-slate-500 uppercase tracking-widest">Avg. Processing</p>
              <h3 className="text-4xl font-extrabold text-slate-100">&lt; 3.5ms</h3>
              <p className="text-xs text-slate-400 font-light">Sub-millisecond prediction</p>
            </div>
            <div className="space-y-1 pl-4">
              <p className="text-sm font-mono text-slate-500 uppercase tracking-widest">System Uplift</p>
              <h3 className="text-4xl font-extrabold text-emerald-400">+14.2%</h3>
              <p className="text-xs text-slate-400 font-light">Confidence improvement</p>
            </div>
          </div>
        </section>

        {/* THREE CORE PILOT HIGHLIGHTS */}
        <section className="grid md:grid-cols-3 gap-8">
          {/* Card 1: Hybrid AI */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700/60 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-neon-cyan/5">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Hybrid AI Scoring</h3>
            <p className="text-sm text-slate-400 font-light leading-relaxed">
              Calculates threat indices by weighting classical estimators (70%) and quantum simulations (30%), balancing structural safety and processing throughput.
            </p>
          </div>

          {/* Card 2: Quantum Kernels */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700/60 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow-neon-purple/5">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Quantum Kernel SVM</h3>
            <p className="text-sm text-slate-400 font-light leading-relaxed">
              Embeds transaction vectors into a high-dimensional complex Hilbert Space using ZZ Feature Maps, unlocking highly convoluted mathematical connections.
            </p>
          </div>

          {/* Card 3: Explainable AI */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700/60 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-indigo-500/5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Explainable AI (XAI)</h3>
            <p className="text-sm text-slate-400 font-light leading-relaxed">
              Provides detailed operational reasoning behind alerts (midnight transfers, velocity outliers, mismatched terminals) to maximize auditing readability.
            </p>
          </div>
        </section>

        {/* MATH EXPLANATION INTERACTIVE SECTION */}
        <section className="glass-card rounded-3xl p-8 border border-slate-800 relative overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold text-slate-100 leading-tight">
                The Mathematics of the Quantum Kernel Uplift
              </h2>
              <p className="text-sm text-slate-400 font-light leading-relaxed">
                By projecting low-dimensional PCA transactions to $2^N$ Bloch-state distributions, the system measures the state overlap fidelity matrix. If classical algorithms (like Isolation Forests) are uncertain of a fraud signature, the Quantum Kernel SVM evaluates the mathematical state proximity compared to verified threat templates.
              </p>
              
              <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-850 font-mono text-[13px] text-cyan-400 space-y-2">
                <p className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Aggregate Risk Calculation Formula</p>
                <div className="text-base text-slate-200">
                  Risk = 0.7 &times; Score<sub>Classical</sub> + 0.3 &times; Score<sub>Quantum</sub>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center relative">
              <div className="w-64 h-64 rounded-full border border-dashed border-cyan-500/20 flex items-center justify-center animate-spin-slow">
                <div className="w-48 h-48 rounded-full border border-cyan-500/30 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border border-purple-500/40 flex items-center justify-center">
                    <Cpu className="w-12 h-12 text-cyan-400 animate-pulse" />
                  </div>
                </div>
              </div>
              <div className="absolute top-10 left-10 text-xs font-mono text-purple-400 bg-slate-950/80 border border-slate-800 px-2.5 py-1 rounded">|&phi;(x)&gt;</div>
              <div className="absolute bottom-10 right-10 text-xs font-mono text-cyan-400 bg-slate-950/80 border border-slate-800 px-2.5 py-1 rounded">K(x, y)</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
