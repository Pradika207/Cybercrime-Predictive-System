import React, { useState, useEffect } from 'react';
import { Shield, Target, AlertCircle, MapPin, Loader2, Info, ChevronRight, Activity, Zap, CheckCircle2 } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const CircularGauge = ({ score }) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;
    
    // Color mapping
    const getColor = (s) => {
        if (s >= 80) return '#ff3e3e';
        if (s >= 50) return '#d29922';
        return '#00f0ff';
    };
    
    const color = getColor(score);

    return (
        <div className="relative flex items-center justify-center w-40 h-40">
            <svg className="transform -rotate-90 w-full h-full">
                <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="12"
                    fill="transparent"
                />
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx="80"
                    cy="80"
                    r={radius}
                    stroke={color}
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={circumference}
                    style={{ filter: `drop-shadow(0 0 10px ${color})` }}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-black font-mono" style={{ color }}>{score}</span>
                <span className="text-[10px] text-cyber-muted tracking-widest uppercase">Score</span>
            </div>
        </div>
    );
};

const Prediction = () => {
    const [formData, setFormData] = useState({
        fraud_type: 'UPI',
        amount: '',
        hour: '12',
        location: ''
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null); // Clear previous
        try {
            const res = await axios.post('http://localhost:5000/api/predict', {
                fraudType: formData.fraud_type,
                amount: Number(formData.amount),
                time: Number(formData.hour),
                location: formData.location || "System Detected Sector"
            });
            setTimeout(() => {
                setResult(res.data);
                setLoading(false);
            }, 1200); // Artificial delay for cool UI effect
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    return (
        <div className="p-8 pb-16 flex flex-col gap-8 w-full max-w-7xl mx-auto">
            <div>
                <h2 className="text-3xl font-bold mb-1 flex items-center gap-3">
                    Risk Prediction Engine
                </h2>
                <p className="text-cyber-muted text-sm">Deploy predictive ML models to forecast high-risk withdrawal vectors.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Prediction Form */}
                <div className="glass-panel p-8 relative overflow-hidden h-fit">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Target size={120} />
                    </div>

                    <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-cyber-indigo/20 flex items-center justify-center border border-cyber-indigo/30">
                            <Shield className="text-cyber-indigo" size={18} />
                        </div>
                        Incident Parameters
                    </h3>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-cyber-muted uppercase tracking-wider">Fraud Vector</label>
                            <select
                                value={formData.fraud_type}
                                onChange={(e) => setFormData({ ...formData, fraud_type: e.target.value })}
                                className="bg-cyber-dark/50 border border-white/10 rounded-lg p-3 outline-none focus:border-cyber-accent transition-colors text-white"
                            >
                                <option>UPI</option>
                                <option>Card Cloning</option>
                                <option>Phishing</option>
                                <option>ATM Skimming</option>
                                <option>Vishing</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-cyber-muted uppercase tracking-wider">Transaction Amount (INR)</label>
                            <input
                                type="number"
                                required
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                placeholder="e.g. 50000"
                                className="bg-cyber-dark/50 border border-white/10 rounded-lg p-3 outline-none focus:border-cyber-accent transition-colors text-white"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-cyber-muted uppercase tracking-wider w-full flex justify-between">
                                <span>Estimated Time (Military Hour)</span>
                                <span className="text-cyber-accent font-bold">{formData.hour.padStart(2, '0')}:00</span>
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="23"
                                value={formData.hour}
                                onChange={(e) => setFormData({ ...formData, hour: e.target.value })}
                                className="w-full h-2 bg-cyber-dark border border-white/10 rounded-lg appearance-none cursor-pointer accent-cyber-accent"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-cyber-muted uppercase tracking-wider">Incident Source Location (Optional)</label>
                            <input
                                type="text"
                                placeholder="Region or Cluster Name"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className="bg-cyber-dark/50 border border-white/10 rounded-lg p-3 outline-none focus:border-cyber-accent transition-colors text-white"
                            />
                        </div>

                        <button
                            disabled={loading}
                            className="mt-4 cyber-button w-full flex items-center justify-center gap-3 font-bold text-sm h-14 tracking-widest"
                        >
                            {loading ? (
                                <><Loader2 className="animate-spin" size={20} /> INITIALIZING NEURONS...</>
                            ) : (
                                <><Target size={20} /> GENERATE PREDICTION</>
                            )}
                        </button>
                    </form>
                </div>

                {/* Prediction Results Panel */}
                <div className="flex flex-col h-full">
                    <AnimatePresence mode="wait">
                        {!loading && !result && (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex-1 glass-panel border border-white/5 flex flex-col items-center justify-center p-12 text-center min-h-[500px] relative overflow-hidden group"
                            >
                                {/* Grid Background Scanlines */}
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
                                
                                {/* Scanning Bar Animation */}
                                <div className="absolute top-0 left-0 w-full h-[2px] bg-cyber-accent/50 shadow-[0_0_20px_#00f0ff] animate-scan-y opacity-50"></div>

                                <div className="relative">
                                    <div className="w-32 h-32 rounded-full border border-cyber-accent/20 bg-cyber-dark/50 flex items-center justify-center mb-8 relative z-10 backdrop-blur-md">
                                        {/* Radar sweep effect */}
                                        <div className="absolute inset-0 rounded-full border border-cyber-accent/10"></div>
                                        <div className="absolute inset-2 border border-cyber-accent/20 rounded-full border-dashed animate-spin-slow"></div>
                                        <div className="absolute inset-4 border border-cyber-indigo/30 rounded-full border-dotted animate-reverse-spin"></div>
                                        <div className="absolute inset-0 bg-gradient-to-tr from-cyber-accent/5 to-transparent rounded-full animate-pulse"></div>
                                        <Target size={40} className="text-cyber-accent/60 z-20" />
                                    </div>
                                    
                                    {/* Data nodes around radar */}
                                    <div className="absolute -left-8 top-1/2 w-4 h-px bg-cyber-accent/30"></div>
                                    <div className="absolute -right-8 top-1/2 w-4 h-px bg-cyber-accent/30"></div>
                                    <div className="absolute top-0 left-1/2 h-4 w-px bg-cyber-accent/30"></div>
                                </div>

                                <div className="relative z-10 flex flex-col items-center">
                                    <h4 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-indigo mb-2 tracking-[0.3em] uppercase drop-shadow-[0_0_10px_rgba(0,240,255,0.3)]">
                                        System Standby Phase
                                    </h4>
                                    
                                    <div className="flex items-center gap-3 mt-4 px-4 py-2 bg-cyber-dark/80 rounded-full border border-white/5">
                                        <div className="w-2 h-2 rounded-full bg-cyber-warning animate-pulse"></div>
                                        <p className="text-[10px] text-cyber-muted/80 tracking-widest font-mono uppercase">
                                            Awaiting Vector Parameters...
                                        </p>
                                    </div>

                                    {/* Mock terminal loading lines */}
                                    <div className="w-full max-w-[200px] flex flex-col gap-2 mt-8 opacity-40">
                                        <div className="h-1 w-full bg-white/5 rounded overflow-hidden">
                                            <div className="h-full bg-cyber-accent/50 w-1/3 animate-pulse"></div>
                                        </div>
                                        <div className="h-1 w-full bg-white/5 rounded overflow-hidden">
                                            <div className="h-full bg-cyber-indigo/50 w-2/3 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                                        </div>
                                        <div className="h-1 w-full bg-white/5 rounded overflow-hidden">
                                            <div className="h-full bg-cyber-success/50 w-1/2 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {loading && (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex-1 glass-panel flex flex-col items-center justify-center p-12 text-center min-h-[500px]"
                            >
                                <div className="relative">
                                    <Loader2 className="animate-spin text-cyber-accent w-16 h-16" />
                                    <Activity className="absolute inset-0 m-auto text-cyber-indigo animate-pulse w-6 h-6" />
                                </div>
                                <div className="mt-8 font-mono text-xs text-cyber-accent tracking-[0.3em] uppercase">
                                    Analyzing behavioral patterns...
                                </div>
                                <div className="w-48 h-1 bg-white/10 mt-4 rounded-full overflow-hidden">
                                     <motion.div
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 1.2, ease: "linear" }}
                                        className="h-full bg-cyber-accent"
                                     />
                                </div>
                            </motion.div>
                        )}

                        {!loading && result && (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex-1 flex flex-col gap-6"
                            >
                                {/* MAIN RISK METRIC CARD */}
                                <div className={`glass-panel p-6 border-l-4 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6
                                    ${result.riskLevel === 'High' ? 'border-cyber-danger shadow-[0_0_30px_rgba(255,62,62,0.15)] bg-cyber-danger/5' : 
                                      result.riskLevel === 'Medium' ? 'border-cyber-warning bg-cyber-warning/5' : 
                                      'border-cyber-success bg-cyber-success/5'}
                                `}>
                                    {result.riskLevel === 'High' && (
                                        <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] font-bold text-cyber-danger tracking-widest uppercase bg-cyber-danger/10 px-2 py-1 rounded">
                                            <AlertCircle size={12} className="animate-pulse" /> High Risk Zone Detected
                                        </div>
                                    )}

                                    <div className="flex flex-col gap-2 relative z-10 w-full md:w-auto">
                                        <h3 className="text-xs font-bold text-cyber-muted uppercase tracking-[0.2em]">Risk Status</h3>
                                        <div className={`text-4xl font-black uppercase tracking-wider
                                            ${result.riskLevel === 'High' ? 'text-cyber-danger' : result.riskLevel === 'Medium' ? 'text-cyber-warning' : 'text-cyber-success'}
                                        `}>
                                            {result.riskLevel}
                                        </div>
                                        <div className="text-xs text-cyber-muted font-mono mt-2">
                                            Probability Matrix: {(result.probability).toFixed(1)}%
                                        </div>
                                    </div>

                                    <div className="relative z-10">
                                        <CircularGauge score={result.riskScore} />
                                    </div>
                                    
                                    <div className="absolute -right-16 -top-16 opacity-5 pointer-events-none">
                                        <Activity size={200} />
                                    </div>
                                </div>

                                {/* TIMELINE SIMULATION */}
                                <div className="glass-panel p-6">
                                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyber-muted mb-4 flex items-center gap-2">
                                        <Zap size={14} className="text-cyber-indigo" /> Threat Escalation Timeline
                                    </h4>
                                    <div className="flex items-center justify-between relative">
                                        <div className="absolute left-0 right-0 top-1/2 h-px bg-white/10 -z-10"></div>
                                        {[
                                            { label: 'T-2 Hours', val: 'Low' },
                                            { label: 'T-30 Mins', val: 'Elevated' },
                                            { label: 'Current', val: result.riskLevel, active: true }
                                        ].map((t, i) => (
                                            <div key={i} className="flex flex-col items-center bg-cyber-dark p-2 rounded">
                                                <div className={`w-3 h-3 rounded-full mb-2 border-2 ${t.active ? 'bg-cyber-accent border-cyber-accent shadow-[0_0_10px_#00f0ff]' : 'bg-cyber-dark border-cyber-muted'}`}></div>
                                                <span className="text-[10px] text-cyber-muted mb-1">{t.label}</span>
                                                <span className={`text-[10px] font-bold uppercase ${t.active ? 'text-cyber-accent' : 'text-white'}`}>{t.val}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* INSIGHTS & RECOMMENDATIONS GRID */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="glass-panel p-5 bg-white/[0.02]">
                                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyber-muted mb-4 border-b border-white/5 pb-2">
                                            AI Insights
                                        </h4>
                                        <ul className="flex flex-col gap-3">
                                            {result.insights?.map((insight, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-xs text-white/80 leading-relaxed">
                                                    <ChevronRight size={14} className="text-cyber-accent mt-0.5 shrink-0" />
                                                    {insight}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="glass-panel p-5 bg-white/[0.02]">
                                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyber-muted mb-4 border-b border-white/5 pb-2">
                                            Recommended Actions
                                        </h4>
                                        <ul className="flex flex-col gap-3">
                                            {result.recommendations?.map((rec, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-xs text-white/80 leading-relaxed font-semibold">
                                                    <CheckCircle2 size={14} className={`${result.riskLevel === 'High' ? 'text-cyber-danger' : 'text-cyber-success'} mt-0.5 shrink-0`} />
                                                    {rec}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Prediction;
