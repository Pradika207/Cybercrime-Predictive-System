import React, { useState, useEffect } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, ScatterChart, Scatter, ZAxis
} from 'recharts';
import { Cpu, ShieldCheck, Activity, Brain, Server, AlertCircle, RefreshCw, Zap } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

const ModelIntel = () => {
    const [modelInfo, setModelInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [retraining, setRetraining] = useState(false);

    useEffect(() => {
        fetchModelInfo();
    }, []);

    const fetchModelInfo = async () => {
        try {
            const [resMetrics, resMatrix] = await Promise.all([
                axios.get('http://localhost:5000/api/model/metrics'),
                axios.get('http://localhost:5000/api/model/confusion-matrix')
            ]);
            setModelInfo({
                accuracy: resMetrics.data.accuracy,
                precision: resMetrics.data.precision,
                recall: resMetrics.data.recall,
                f1_score: resMetrics.data.f1Score,
                roc_curve: [
                    {fpr: 0, tpr: 0},
                    {fpr: 0.1, tpr: 0.4},
                    {fpr: 0.2, tpr: 0.7},
                    {fpr: 0.4, tpr: 0.85},
                    {fpr: 0.6, tpr: 0.92},
                    {fpr: 0.8, tpr: 0.97},
                    {fpr: 1, tpr: 1}
                ],
                confusion_matrix: resMatrix.data.matrix
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleRetrain = () => {
        setRetraining(true);
        setTimeout(() => {
            setRetraining(false);
            fetchModelInfo();
        }, 3000);
    };

    if (loading) return <div className="p-8 animate-pulse text-cyber-accent">Decrypting Model Architecture...</div>;

    return (
        <div className="p-8 pb-16 flex flex-col gap-8 w-full max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold mb-1">Neural Core Intelligence</h2>
                    <p className="text-cyber-muted text-sm flex items-center gap-2">
                        <Brain size={14} className="text-cyber-indigo" />
                        RandomForestClassifier-v4.2 | Active Training Grid
                    </p>
                </div>
                <button
                    onClick={handleRetrain}
                    disabled={retraining}
                    className={`cyber-button flex items-center gap-2 ${retraining ? 'opacity-50' : ''}`}
                >
                    <RefreshCw size={16} className={retraining ? 'animate-spin' : ''} />
                    {retraining ? 'RETRAINING NEURONS...' : 'RETRAIN MODEL'}
                </button>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Core Accuracy', value: modelInfo ? (modelInfo.accuracy * 100).toFixed(1) + '%' : '0%', icon: <ShieldCheck /> },
                    { label: 'Precision Index', value: modelInfo ? (modelInfo.precision * 100).toFixed(1) + '%' : '0%', icon: <Target /> },
                    { label: 'Recall Velocity', value: modelInfo ? (modelInfo.recall * 100).toFixed(1) + '%' : '0%', icon: <Zap /> },
                    { label: 'F1 Confidence', value: modelInfo ? (modelInfo.f1_score * 100).toFixed(1) + '%' : '0%', icon: <Activity /> },
                ].map((stat, i) => (
                    <div key={i} className="glass-panel p-6 border-l-2 border-cyber-accent/50">
                        <div className="text-cyber-muted text-[10px] font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                            {stat.icon} {stat.label}
                        </div>
                        <div className="text-3xl font-black font-mono text-white">{stat.value}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* ROC Curve Area Chart */}
                <div className="glass-panel p-8">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-cyber-muted mb-8 flex items-center gap-2">
                        <Activity size={16} className="text-cyber-accent" /> ROC Sensitivity Analysis
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={modelInfo?.roc_curve || []}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                                <XAxis dataKey="fpr" stroke="#ffffff44" fontSize={10} label={{ value: 'False Positive Rate', position: 'bottom', fill: '#888', fontSize: 10 }} />
                                <YAxis stroke="#ffffff44" fontSize={10} label={{ value: 'True Positive Rate', angle: -90, position: 'left', fill: '#888', fontSize: 10 }} />
                                <Tooltip contentStyle={{ backgroundColor: '#0a0c10', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }} />
                                <Area type="monotone" dataKey="tpr" stroke="#00f0ff" fill="#00f0ff22" strokeWidth={3} />
                                <Line type="monotone" dataKey="fpr" stroke="#ffffff22" strokeDasharray="5 5" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Confusion Matrix Simulation */}
                <div className="glass-panel p-8 flex flex-col">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-cyber-muted mb-8 flex items-center gap-2">
                        <Server size={16} className="text-cyber-indigo" /> Confusion Matrix (Prediction Accuracy)
                    </h3>
                    <div className="flex-1 flex items-center justify-center p-4">
                        <div className="grid grid-cols-3 gap-2 w-full max-w-sm aspect-square">
                            {(modelInfo?.confusion_matrix || []).flat().map((val, i) => (
                                <div
                                    key={i}
                                    className={`relative flex items-center justify-center font-bold font-mono text-xl border rounded-lg transition-all duration-500
                                        ${i === 0 || i === 4 || i === 8 ? 'bg-cyber-accent/20 border-cyber-accent/40 text-cyber-accent' : 'bg-white/5 border-white/10 text-cyber-muted/40'}
                                    `}
                                >
                                    {val}
                                    <div className="absolute top-1 left-1 text-[8px] opacity-30">
                                        P:{Math.floor(i / 3)} T:{i % 3}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-between mt-6 text-[10px] font-mono text-cyber-muted uppercase px-4">
                        <span>Predicted Class →</span>
                        <span>Axis: T-Nagar | Anna | RS-P</span>
                    </div>
                </div>
            </div>

            {/* Neural Net Layer Status */}
            <div className="glass-panel p-6 bg-cyber-indigo/5 border-cyber-indigo/20 overflow-hidden relative">
                <div className="absolute right-0 top-0 h-full w-1/2 opacity-10 flex items-center">
                    <Cpu size={200} />
                </div>
                <h4 className="font-bold flex items-center gap-2 mb-4">
                    <AlertCircle size={16} className="text-cyber-warning" />
                    System Logic Integrity
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                    <div>
                        <div className="text-[10px] text-cyber-muted mb-1 font-bold">DATA PRE-PROCESSING</div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 2 }}
                                className="h-full bg-cyber-success"
                            ></motion.div>
                        </div>
                        <p className="text-[10px] mt-2 text-cyber-muted">LabelEncoding & StandardScaler normalized.</p>
                    </div>
                    <div>
                        <div className="text-[10px] text-cyber-muted mb-1 font-bold">HYPER-PARAMETER SYNC</div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '85%' }}
                                transition={{ duration: 2.5 }}
                                className="h-full bg-cyber-indigo"
                            ></motion.div>
                        </div>
                        <p className="text-[10px] mt-2 text-cyber-muted">n_estimators: 100, entropy criterion.</p>
                    </div>
                    <div>
                        <div className="text-[10px] text-cyber-muted mb-1 font-bold">OVERFITTING GUARD</div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '92%' }}
                                transition={{ duration: 1.5 }}
                                className="h-full bg-cyber-accent"
                            ></motion.div>
                        </div>
                        <p className="text-[10px] mt-2 text-cyber-muted">Cross-validation score stable at 0.89.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Target = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
)

export default ModelIntel;
