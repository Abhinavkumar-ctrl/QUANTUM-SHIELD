import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { 
  Activity, 
  ShieldAlert, 
  ShieldCheck, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Terminal,
  AlertTriangle 
} from 'lucide-react';

export default function LiveDetection() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [stream, setStream] = useState([]);
  const [activeAlert, setActiveAlert] = useState(null);
  const streamEndRef = useRef(null);

  // Web Audio synth engine for security alert sounds
  const playAlertSound = () => {
    if (isMuted) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      // Dual oscillators for an elegant scifi cybersecurity alarm synth sound
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc1.type = 'sawtooth';
      osc2.type = 'sine';
      
      osc1.frequency.setValueAtTime(520, audioCtx.currentTime); // Pitch
      osc1.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3); // Pitch bend
      
      osc2.frequency.setValueAtTime(260, audioCtx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.3);
      
      gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5); // Decay
      
      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc1.start();
      osc2.start();
      osc1.stop(audioCtx.currentTime + 0.55);
      osc2.stop(audioCtx.currentTime + 0.55);
    } catch (e) {
      console.warn("AudioContext failed to initialize (browser autoplay block).", e);
    }
  };

  // Helper lists to auto-simulate realistic metadata
  const countries = ["US", "US", "CA", "DE", "FR", "JP", "IN", "BR", "AU"];
  const devices = ["iPhone 13", "Samsung Galaxy S22", "MacBook Pro", "Windows Desktop", "Ubuntu Server", "Google Pixel 6"];

  const generateLiveTransaction = async () => {
    // Determine if this transaction will be an anomaly (roughly 20% rate for simulation excitement!)
    const isAnomalous = Math.random() < 0.20;
    
    // Core parameters
    const txn_id = `TXN${Math.floor(100000 + Math.random() * 900000)}`;
    const amount = isAnomalous 
      ? parseFloat((Math.random() * 800 + 150).toFixed(2)) 
      : parseFloat((Math.random() * 95 + 5).toFixed(2));
      
    const isMidnight = isAnomalous ? (Math.random() < 0.7 ? 1 : 0) : (Math.random() < 0.15 ? 1 : 0);
    const hour = isMidnight ? Math.floor(Math.random() * 5) : Math.floor(Math.random() * 18 + 6);
    
    const country_mismatch = isAnomalous ? (Math.random() < 0.6 ? 1 : 0) : 0;
    const country = country_mismatch ? countries[Math.floor(Math.random() * (countries.length - 2) + 2)] : "US";
    
    const geo_velocity = country_mismatch 
      ? parseFloat((Math.random() * 700 + 450).toFixed(2)) 
      : parseFloat((Math.random() * 80).toFixed(2));
      
    const device = isAnomalous && Math.random() < 0.6 
      ? "Unknown Linux Terminal" 
      : devices[Math.floor(Math.random() * devices.length)];

    const txPayload = {
      transaction_id: txn_id,
      Amount: amount,
      device: device,
      country: country,
      hour: hour,
      geo_velocity_kmh: geo_velocity,
      country_mismatch: country_mismatch,
      is_midnight: isMidnight
    };

    try {
      // Connect to API
      const res = await axios.post('/api/predict', txPayload);
      handleNewResult(txPayload, res.data);
    } catch (err) {
      // Fallback prediction calculation locally in case backend is offline
      const classical = isAnomalous ? Math.random() * 0.3 + 0.65 : Math.random() * 0.2 + 0.05;
      const quantum = isAnomalous ? Math.random() * 0.35 + 0.6 : Math.random() * 0.15 + 0.05;
      const final = 0.7 * classical + 0.3 * quantum;
      const risk = final >= 0.7 ? "HIGH" : final >= 0.35 ? "MEDIUM" : "LOW";
      
      const reasons = [];
      if (amount > 400) reasons.push(`High-value transaction outlier ($${amount.toFixed(2)})`);
      if (isMidnight) reasons.push(`Suspicious off-hours transaction (Time: ${String(hour).padStart(2, '0')}:00)`);
      if (country_mismatch) reasons.push(`Geo-location mismatch: Device active in ${country} while card registered in US`);
      if (geo_velocity > 500) reasons.push(`Unrealistic spatial transition speed (${geo_velocity} km/h) - impossible travel velocity`);
      if (device.includes("Linux")) reasons.push("Non-standard browser footprint: transaction originated from unknown terminal/server OS");
      if (reasons.length === 0) reasons.push(risk === "HIGH" ? "Multiple borderline variables triggered threat threshold" : "Safe structural signature matched");

      const localPred = {
        transaction_id: txn_id,
        classical_score: parseFloat(classical.toFixed(4)),
        quantum_score: parseFloat(quantum.toFixed(4)),
        final_score: parseFloat(final.toFixed(4)),
        risk_level: risk,
        reasons: reasons
      };
      
      handleNewResult(txPayload, localPred);
    }
  };

  const handleNewResult = (tx, pred) => {
    const enrichedTx = {
      ...tx,
      ...pred,
      timeString: new Date().toLocaleTimeString()
    };

    setStream(prev => {
      const updated = [...prev, enrichedTx];
      if (updated.length > 50) updated.shift(); // Keep logs memory efficient at 50 max items
      return updated;
    });

    if (pred.risk_level === 'HIGH') {
      setActiveAlert(enrichedTx);
      playAlertSound();
      
      // Auto dismiss banner popup after 4 seconds
      setTimeout(() => {
        setActiveAlert(prev => prev && prev.transaction_id === enrichedTx.transaction_id ? null : prev);
      }, 4000);
    }
  };

  // Run stream loop
  useEffect(() => {
    if (!isPlaying) return;
    
    // First immediate load
    generateLiveTransaction();
    
    const interval = setInterval(generateLiveTransaction, 3000); // Poll/Stream every 3 seconds
    return () => clearInterval(interval);
  }, [isPlaying, isMuted]);

  // Scroll to bottom helper
  useEffect(() => {
    if (streamEndRef.current) {
      streamEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [stream]);

  return (
    <div className="space-y-8 pb-10">
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Live Transaction Streamer</h1>
          <p className="text-slate-400 text-sm font-light">Simulating transaction ledgers evaluated in real time by the QPU-ML pipeline.</p>
        </div>
        
        {/* Stream controllers */}
        <div className="flex items-center gap-3">
          {/* Play / Pause Toggle */}
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs font-mono transition-all flex items-center gap-2 border border-slate-800 ${
              isPlaying 
                ? 'bg-cyan-950/40 text-cyan-400 border-cyan-500/20' 
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 animate-pulse" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? "PAUSE LEDGER" : "START STREAM"}
          </button>
          
          {/* Audio Alert Sound Toggle */}
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all hover:border-slate-700"
            title={isMuted ? "Unmute security alarms" : "Mute security alarms"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>
        </div>
      </div>

      {/* DETECTED POPUP FLOATING MODAL */}
      {activeAlert && (
        <div className="fixed top-6 right-6 z-50 max-w-sm rounded-2xl bg-red-950/90 border border-red-500 shadow-neon-red/30 backdrop-blur-md p-4 animate-bounce relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2.5 h-full bg-red-500"></div>
          <div className="flex gap-3 pl-2.5">
            <ShieldAlert className="w-6 h-6 text-red-500 shrink-0 mt-1 animate-pulse" />
            <div className="space-y-1">
              <h4 className="font-extrabold text-sm text-white">INTERCEPTED THREAT LOGGED</h4>
              <p className="text-xs text-red-400 font-mono">ID: {activeAlert.transaction_id} | Final: {(activeAlert.final_score*100).toFixed(1)}%</p>
              <p className="text-[11px] text-slate-300 font-light mt-1">
                {activeAlert.reasons[0]}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SPLIT COCKPIT VIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        
        {/* LEFT COLUMN: ACTIVE TERMINAL FEED */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 lg:col-span-2 flex flex-col justify-between h-[500px]">
          <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-4.5 h-4.5 text-cyan-400" />
              <h3 className="text-sm font-bold text-slate-100 font-mono">QPU_LEDGER_FEED // output</h3>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
              <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-cyan-400 animate-pulse' : 'bg-slate-700'}`}></span>
              {isPlaying ? "CONNECTING..." : "DISCONNECTED"}
            </div>
          </div>

          {/* STREAM TERMINAL */}
          <div className="flex-1 overflow-y-auto font-mono text-xs my-4 space-y-2 pr-2">
            {stream.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center gap-3 text-slate-600 font-light italic">
                <span className="w-2 h-2 rounded-full bg-slate-700 animate-ping"></span>
                Waiting for incoming transaction transactions...
              </div>
            ) : (
              stream.map((tx, idx) => {
                const isHigh = tx.risk_level === 'HIGH';
                const isMed = tx.risk_level === 'MEDIUM';
                return (
                  <div 
                    key={idx} 
                    className={`p-3 rounded-lg border flex justify-between items-center transition-all ${
                      isHigh 
                        ? 'bg-red-950/15 border-red-500/30 text-red-400 shadow-neon-red/5' 
                        : isMed
                          ? 'bg-amber-950/10 border-amber-500/20 text-amber-300'
                          : 'bg-slate-900/40 border-slate-800/60 text-slate-400'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slate-200">{tx.transaction_id}</span>
                        <span className="text-[10px] text-slate-500">{tx.timeString}</span>
                        <span className="text-[10px] uppercase font-bold tracking-wider">{tx.device}</span>
                      </div>
                      <div className="text-[10px] font-light text-slate-400">
                        Amount: <span className="text-slate-100">${tx.Amount.toFixed(2)}</span> | Country: <span className="text-slate-100">{tx.country}</span> | Velocity: <span className="text-slate-100">{tx.geo_velocity_kmh} km/h</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right font-mono">
                        <span className="text-[9px] text-slate-500 uppercase block">Threat</span>
                        <span className={`text-xs font-bold ${isHigh ? 'text-red-500' : isMed ? 'text-amber-500' : 'text-emerald-500'}`}>
                          {(tx.final_score*100).toFixed(1)}%
                        </span>
                      </div>
                      <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 border ${
                        isHigh 
                          ? 'bg-red-500/20 border-red-500 animate-ping' 
                          : isMed 
                            ? 'bg-amber-500/20 border-amber-500' 
                            : 'bg-emerald-500/20 border-emerald-500'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isHigh ? 'bg-red-500' : isMed ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
                      </span>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={streamEndRef} />
          </div>
        </div>

        {/* RIGHT COLUMN: RECENT BLOCK DIAGNOSTIC DETAIL */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col justify-between h-[500px]">
          <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
            <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wide">Threat Auditor Focus</h3>
            <ShieldAlert className="w-4 h-4 text-purple-400" />
          </div>

          {stream.length === 0 ? (
            <div className="flex-1 flex flex-col justify-center items-center text-center text-slate-500 text-xs py-10 px-4 space-y-2">
              <ShieldCheck className="w-12 h-12 text-slate-700" />
              <p className="font-light">No audited transaction selected. Run stream to evaluate indicators.</p>
            </div>
          ) : (
            (() => {
              const latest = stream[stream.length - 1];
              const isHigh = latest.risk_level === 'HIGH';
              const isMed = latest.risk_level === 'MEDIUM';
              
              return (
                <div className="flex-1 flex flex-col justify-between pt-4 space-y-6">
                  {/* Focus summary */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xl font-extrabold text-white">{latest.transaction_id}</h4>
                        <span className="text-[10px] font-mono text-slate-500">{latest.timeString}</span>
                      </div>
                      <span className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded border uppercase ${
                        isHigh 
                          ? 'bg-red-950/20 border-red-500/30 text-red-500' 
                          : isMed 
                            ? 'bg-amber-950/20 border-amber-500/30 text-amber-500' 
                            : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-500'
                      }`}>
                        {latest.risk_level} Risk
                      </span>
                    </div>

                    {/* Breakdown sliders */}
                    <div className="space-y-3 font-mono text-[11px] bg-slate-900/30 p-4 rounded-xl border border-slate-850">
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-slate-500">XGBoost Classical:</span>
                          <span className="text-slate-300">{(latest.classical_score*100).toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${latest.classical_score*100}%` }}></div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-slate-500">QSVM Quantum:</span>
                          <span className="text-slate-300">{(latest.quantum_score*100).toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-purple-500 h-full rounded-full" style={{ width: `${latest.quantum_score*100}%` }}></div>
                        </div>
                      </div>

                      <div className="space-y-1 border-t border-slate-800 pt-2 mt-2">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-400">Hybrid threat index:</span>
                          <span className={isHigh ? 'text-red-500' : isMed ? 'text-amber-500' : 'text-emerald-500'}>
                            {(latest.final_score*100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Reasons details */}
                  <div className="space-y-2 flex-1 overflow-y-auto">
                    <h5 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Explainable AI Risk Factors:</h5>
                    <div className="space-y-1.5 pr-1">
                      {latest.reasons.map((reason, idx) => (
                        <div key={idx} className="text-xs text-slate-300 font-light flex items-start gap-2 bg-slate-900/20 px-3 py-2 rounded border border-slate-850">
                          <AlertTriangle className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${isHigh ? 'text-red-500' : isMed ? 'text-amber-500' : 'text-cyan-400'}`} />
                          <span>{reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()
          )}
        </div>
      </div>
    </div>
  );
}
