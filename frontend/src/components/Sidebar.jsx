import React from 'react';
import { 
  ShieldAlert, 
  LayoutDashboard, 
  Activity, 
  Binary, 
  Sliders, 
  Cpu, 
  UserCheck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function Sidebar({ currentPage, setCurrentPage, isCollapsed, setIsCollapsed }) {
  const menuItems = [
    { id: 'landing', label: 'Overview Portal', icon: Sliders },
    { id: 'dashboard', label: 'Threat Center', icon: LayoutDashboard },
    { id: 'live', label: 'Live Simulation', icon: Activity },
    { id: 'analysis', label: 'Score Analyzer', icon: Binary },
    { id: 'quantum', label: 'Quantum Core', icon: Cpu },
    { id: 'admin', label: 'Intelligence Ledger', icon: UserCheck }
  ];

  return (
    <aside 
      className={`bg-slate-950/80 border-r border-slate-800/80 p-5 flex flex-col justify-between h-screen fixed left-0 top-0 z-20 backdrop-blur-md transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-20 items-center' : 'w-72'
      }`}
    >
      {/* COLLAPSE/EXPAND TOGGLE BUTTON */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)} 
        className="absolute top-8 -right-3 w-6 h-6 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors z-30 shadow-md shadow-black/50"
        title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      <div>
        {/* BRAND LOGO */}
        <div className={`flex items-center group select-none ${isCollapsed ? 'justify-center mb-8' : 'gap-3 mb-10'}`}>
          <div className="relative">
            <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 opacity-70 blur group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative rounded-lg bg-slate-900 p-2 border border-slate-700/50">
              <ShieldAlert className="w-5.5 h-5.5 text-cyan-400 group-hover:text-purple-400 transition-colors" />
            </div>
          </div>
          {!isCollapsed && (
            <div className="transition-opacity duration-300">
              <h1 className="font-extrabold text-lg tracking-wider text-white">
                QUANTUM<span className="text-cyan-400 font-light">SHIELD</span>
              </h1>
              <p className="text-[9px] text-purple-400 font-mono tracking-widest uppercase">Hybrid AI Core</p>
            </div>
          )}
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="space-y-1.5 w-full">
          {!isCollapsed && (
            <p className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest mb-3 pl-3">SYSTEM OPERATIONS</p>
          )}
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                title={isCollapsed ? item.label : undefined}
                className={`w-full flex items-center transition-all duration-305 group font-medium ${
                  isCollapsed ? 'justify-center px-1.5 py-3.5 rounded-xl' : 'gap-3 px-4 py-3 rounded-xl'
                } ${
                  isActive 
                    ? 'bg-gradient-to-r from-cyan-950/40 to-purple-950/20 text-cyan-400 border-l-2 border-cyan-500 shadow-neon-cyan/10' 
                    : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-100'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 shrink-0 ${
                  isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-cyan-400'
                }`} />
                {!isCollapsed && <span className="text-sm tracking-wide">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* SYSTEM TELEMETRY */}
      {isCollapsed ? (
        <div className="flex flex-col items-center gap-3 py-4 border-t border-slate-800/80 w-full text-slate-500">
          <div className="relative group/telemetry">
            <Cpu className="w-5 h-5 text-purple-400 animate-pulse cursor-help" />
            
            {/* HOVER TOOLTIP FOR COLLAPSED MODE */}
            <div className="absolute left-10 bottom-0 bg-slate-950 border border-slate-800 p-3.5 rounded-2xl font-mono text-[10px] space-y-1.5 w-48 shadow-2xl pointer-events-none opacity-0 group-hover/telemetry:opacity-100 transition-opacity duration-200 z-50">
              <div className="text-[9px] font-bold text-slate-400 tracking-wider uppercase border-b border-slate-850 pb-1.5 mb-1.5">QPU System Telemetry</div>
              <div className="flex justify-between"><span>Registers:</span><span className="text-purple-400">4 Qubits</span></div>
              <div className="flex justify-between"><span>Mapping:</span><span className="text-cyan-400">ZZFeatureMap</span></div>
              <div className="flex justify-between"><span>Simulator:</span><span className="text-emerald-400">ACTIVE</span></div>
              <div className="flex justify-between pt-1.5 border-t border-slate-850"><span>Node API:</span><span className="text-slate-300">8000</span></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-4 font-mono text-[10px] space-y-1.5 text-slate-500 transition-all duration-300">
          <div className="flex justify-between items-center">
            <span>Qubit Registers:</span>
            <span className="text-purple-400 font-semibold">4 Qubits</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Mapping:</span>
            <span className="text-cyan-400">ZZFeatureMap</span>
          </div>
          <div className="flex justify-between items-center">
            <span>QPU Simulator:</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.2 h-1.2 rounded-full bg-emerald-400 animate-ping"></span>
              ACTIVE
            </span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-800/80">
            <span>Node API:</span>
            <span className="text-slate-300">127.0.0.1:8000</span>
          </div>
        </div>
      )}
    </aside>
  );
}
