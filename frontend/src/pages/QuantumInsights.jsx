import React, { useState } from 'react';
import { Cpu, ShieldCheck, Binary, Sliders, Layers, Sparkles } from 'lucide-react';

export default function QuantumInsights() {
  const [qubitAngles, setQubitAngles] = useState([45, 120, -30, 85]); // Slider values mapping feature spaces

  // Heatmap template (Fidelity Overlap Matrix: safe vs fraud clusters)
  const heatmapData = [
    [0.98, 0.85, 0.42, 0.12, 0.05],
    [0.85, 0.95, 0.51, 0.18, 0.08],
    [0.42, 0.51, 0.89, 0.45, 0.15],
    [0.12, 0.18, 0.45, 0.92, 0.78],
    [0.05, 0.08, 0.15, 0.78, 0.97]
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Quantum Core Insights</h1>
        <p className="text-slate-400 text-sm font-light font-mono text-purple-400 uppercase tracking-widest">QPU Simulator Core: 4-Qubit ZZFeatureMap & Kernel matrices</p>
      </div>

      {/* CORE GRAPHICAL ANALYSIS VIEWS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: BLOC SPHERE MATRIX PANEL (7 Cols) */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800/85 pb-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4.5 h-4.5 text-purple-400" />
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase tracking-wider">Bloch State Simulators</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">2D VECTOR PROJECTIONS</span>
          </div>

          {/* Interactive controls */}
          <div className="grid grid-cols-4 gap-3 bg-slate-900/30 p-4 rounded-xl border border-slate-850">
            {qubitAngles.map((angle, qIdx) => (
              <div key={qIdx} className="space-y-1 font-mono text-[10px] text-slate-400 text-center">
                <span>Qubit q[{qIdx}]</span>
                <input 
                  type="range" 
                  min="-180" 
                  max="180" 
                  value={angle}
                  onChange={(e) => {
                    const newAngles = [...qubitAngles];
                    newAngles[qIdx] = parseInt(e.target.value);
                    setQubitAngles(newAngles);
                  }}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
                <span className="text-[9px] text-purple-400 font-bold block">{angle}&deg; rotation</span>
              </div>
            ))}
          </div>

          {/* Vector representation circles (Bloch Spheres) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-4 justify-items-center">
            {qubitAngles.map((angle, qIdx) => {
              const rad = (angle * Math.PI) / 180;
              const vx = 40 * Math.sin(rad);
              const vy = -40 * Math.cos(rad);
              
              return (
                <div key={qIdx} className="space-y-3 text-center">
                  {/* Bloch Circle SVG */}
                  <svg className="w-24 h-24 overflow-visible" viewBox="0 0 100 100">
                    {/* Circle perimeter */}
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    {/* Horizontal grid dash */}
                    <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3" />
                    {/* Vertical grid dash */}
                    <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3" />
                    {/* Elliptical equator dash */}
                    <ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="rgba(6,182,212,0.1)" strokeWidth="1" strokeDasharray="2" />
                    
                    {/* State vectors vector */}
                    <line x1="50" y1="50" x2={50 + vx} y2={50 + vy} stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
                    {/* Arrow head tip */}
                    <circle cx={50 + vx} cy={50 + vy} r="3" fill="#a855f7" />
                    
                    {/* Label markers */}
                    <text x="50" y="8" fill="rgba(255,255,255,0.4)" fontSize="7" textAnchor="middle" fontFamily="monospace">|0&gt;</text>
                    <text x="50" y="98" fill="rgba(255,255,255,0.4)" fontSize="7" textAnchor="middle" fontFamily="monospace">|1&gt;</text>
                  </svg>
                  
                  <div className="font-mono text-[10px] text-slate-500 space-y-0.5">
                    <span className="font-bold text-white block">Qubit q[{qIdx}]</span>
                    <span className="text-[9px] text-cyan-400 font-light">Z: {Math.cos(rad).toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-xs text-slate-400 leading-relaxed font-light bg-slate-950/20 p-4 rounded-xl border border-slate-900">
            <strong>Simulation Insights:</strong> Moving sliders simulates mapping continuous feature inputs to qubit rotational phases. As features (Amount, hour, terminal mismatch) drift, qubit orientations rotate within their complex dimensions. This enables the precomputed quantum kernel engine to evaluate complex structural correlation clusters.
          </div>
        </div>

        {/* RIGHT COLUMN: KERNEL HEATMAP MATRIX (5 Cols) */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800/85 pb-3">
            <div className="flex items-center gap-2">
              <Binary className="w-4.5 h-4.5 text-cyan-400" />
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase tracking-wider">Fidelity Kernel Matrix</h3>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">K(x, y) HEATMAP</span>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {/* Heatmap Grid */}
            <div className="grid grid-cols-5 gap-1.5 justify-center max-w-[280px] mx-auto">
              {heatmapData.map((row, rIdx) => 
                row.map((val, cIdx) => (
                  <div 
                    key={`${rIdx}-${cIdx}`}
                    className="aspect-square w-12 rounded-md flex items-center justify-center font-mono text-[9px] font-bold transition-all hover:scale-105 select-none"
                    style={{ 
                      backgroundColor: `rgba(168, 85, 247, ${val})`,
                      color: val > 0.5 ? '#ffffff' : 'rgba(255,255,255,0.4)',
                      border: '1px solid rgba(255,255,255,0.03)'
                    }}
                    title={`Fidelity overlap between index [${rIdx}] and [${cIdx}] is ${(val*100).toFixed(0)}%`}
                  >
                    {val.toFixed(2)}
                  </div>
                ))
              )}
            </div>

            {/* Scale legend */}
            <div className="flex justify-between items-center max-w-[280px] mx-auto w-full pt-4 font-mono text-[9px] text-slate-500">
              <span>0.00 (Orthogonal)</span>
              <div className="w-24 h-2 bg-gradient-to-r from-purple-950/10 to-purple-500 rounded-md border border-slate-800"></div>
              <span>1.00 (Identical)</span>
            </div>
          </div>

          <div className="text-xs text-slate-400 leading-relaxed font-light">
            The **Fidelity Quantum Kernel matrix** measures state overlaps:
            $$K(x, y) = |\langle \phi(x) | \phi(y) \rangle|^2$$
            Bright squares highlight similar transaction states. Fraud vectors exhibit distinct, dense overlap clusters, allowing separation in Hilbert Space.
          </div>
        </div>
      </div>

      {/* BOTTOM FEATURE MAP CIRCUIT SCHEMATIC SVG */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
          <Layers className="w-4.5 h-4.5 text-cyan-400" />
          <h3 className="text-sm font-bold text-slate-100 font-mono uppercase tracking-wider">ZZFeatureMap (4-Qubit Circuit Diagram Schematic)</h3>
        </div>

        {/* Beautiful vector rendering of Qiskit ZZFeatureMap circuit */}
        <div className="overflow-x-auto py-4">
          <svg className="min-w-[650px] h-48 mx-auto font-mono text-[10px]" viewBox="0 0 700 160">
            {/* Qubit Wire lines */}
            {["q[0]", "q[1]", "q[2]", "q[3]"].map((label, idx) => (
              <g key={idx}>
                <text x="25" y={35 + idx * 30} fill="#94a3b8" dominantBaseline="middle">{label}</text>
                <line x1="60" y1={35 + idx * 30} x2="680" y2={35 + idx * 30} stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              </g>
            ))}

            {/* 1. H GATES on all wires */}
            {[0, 1, 2, 3].map((idx) => (
              <g key={idx}>
                <rect x="80" y={20 + idx * 30} width="30" height="30" rx="4" fill="#06b6d4" fillOpacity="0.2" stroke="#06b6d4" strokeWidth="1" />
                <text x="95" y={35 + idx * 30} fill="#06b6d4" fontStyle="bold" dominantBaseline="middle" textAnchor="middle">H</text>
              </g>
            ))}

            {/* 2. Rz Rotations for each x[i] */}
            {[0, 1, 2, 3].map((idx) => (
              <g key={idx}>
                <rect x="140" y={20 + idx * 30} width="50" height="30" rx="4" fill="#a855f7" fillOpacity="0.15" stroke="#a855f7" strokeWidth="1" />
                <text x="165" y={35 + idx * 30} fill="#a855f7" dominantBaseline="middle" textAnchor="middle">Rz(x[{idx}])</text>
              </g>
            ))}

            {/* 3. CNOT / Phase/ CNOT entangling blocks */}
            {/* CNOT between q0 and q1 */}
            <line x1="225" y1="35" x2="225" y2="65" stroke="#a855f7" strokeWidth="1.5" />
            <circle cx="225" cy="35" r="3.5" fill="#a855f7" />
            <circle cx="225" cy="65" r="6" fill="none" stroke="#a855f7" strokeWidth="1.5" />
            <line x1="225" y1="59" x2="225" y2="71" stroke="#a855f7" strokeWidth="1" />

            <rect x="250" y="50" width="80" height="30" rx="4" fill="rgba(15,23,42,0.8)" stroke="#a855f7" strokeWidth="1" />
            <text x="290" y="65" fill="#e2e8f0" dominantBaseline="middle" textAnchor="middle" fontSize="8">Rz((&pi;-x0)(&pi;-x1))</text>

            <line x1="350" y1="35" x2="350" y2="65" stroke="#a855f7" strokeWidth="1.5" />
            <circle cx="350" cy="35" r="3.5" fill="#a855f7" />
            <circle cx="350" cy="65" r="6" fill="none" stroke="#a855f7" strokeWidth="1.5" />
            
            {/* Equator divider texts */}
            <text x="440" y="35" fill="rgba(255,255,255,0.06)" fontStyle="bold" fontSize="16" dominantBaseline="middle" textAnchor="middle">...</text>
            <text x="440" y="65" fill="rgba(255,255,255,0.06)" fontStyle="bold" fontSize="16" dominantBaseline="middle" textAnchor="middle">...</text>
            <text x="440" y="95" fill="rgba(255,255,255,0.06)" fontStyle="bold" fontSize="16" dominantBaseline="middle" textAnchor="middle">...</text>
            <text x="440" y="125" fill="rgba(255,255,255,0.06)" fontStyle="bold" fontSize="16" dominantBaseline="middle" textAnchor="middle">...</text>

            {/* ZZ Entangling q2 & q3 */}
            <line x1="520" y1="95" x2="520" y2="125" stroke="#a855f7" strokeWidth="1.5" />
            <circle cx="520" cy="95" r="3.5" fill="#a855f7" />
            <circle cx="520" cy="125" r="6" fill="none" stroke="#a855f7" strokeWidth="1.5" />
            <line x1="520" y1="119" x2="520" y2="131" stroke="#a855f7" strokeWidth="1" />

            <rect x="540" y="110" width="80" height="30" rx="4" fill="rgba(15,23,42,0.8)" stroke="#a855f7" strokeWidth="1" />
            <text x="580" y="125" fill="#e2e8f0" dominantBaseline="middle" textAnchor="middle" fontSize="8">Rz((&pi;-x2)(&pi;-x3))</text>

            <line x1="640" y1="95" x2="640" y2="125" stroke="#a855f7" strokeWidth="1.5" />
            <circle cx="640" cy="95" r="3.5" fill="#a855f7" />
            <circle cx="640" cy="125" r="6" fill="none" stroke="#a855f7" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
