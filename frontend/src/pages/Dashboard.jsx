import React, { useState, useEffect } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { AlertTriangle, TrendingUp, MapPin, Search, ChevronRight, Download, Shield } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [resStats, resTrends, resDist] = await Promise.all([
                    axios.get('http://localhost:5000/api/dashboard/stats'),
                    axios.get('http://localhost:5000/api/dashboard/trends'),
                    axios.get('http://localhost:5000/api/dashboard/distribution')
                ]);
                
                setStats({
                    total_complaints: resStats.data.totalComplaints,
                    active_cases: resStats.data.activeFraudCases,
                    high_risk_zones: resStats.data.highRiskZones,
                    system_accuracy: resStats.data.systemAccuracy,
                    trends: resTrends.data,
                    fraud_types: resDist.data,
                    recent_alerts: [
                        { type: "ATM Skimming", loc: "T Nagar Cluster", risk: "92%", status: "Deploying Unit", color: "text-cyber-danger" },
                        { type: "UPI Redirect", loc: "Anna Nagar West", risk: "84%", status: "Monitoring", color: "text-cyber-warning" },
                        { type: "Card Cloning", loc: "Central Station ATM", risk: "76%", status: "Neutralized", color: "text-cyber-success" },
                        { type: "Phishing Link", loc: "Velachery Hub", risk: "68%", status: "In Investigation", color: "text-cyber-indigo" }
                    ]
                });
            } catch (err) {
                console.error("Failed to fetch statistics", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const handleFilterRegion = async () => {
        const region = window.prompt("Enter region to filter (e.g. Nagar):");
        if (region) {
            try {
                const res = await axios.get(`http://localhost:5000/api/filter?region=${region}`);
                // Simple representation of filtering the table
                const filteredMapping = res.data.results.map(r => ({
                    type: r.type,
                    loc: r.location || region,
                    risk: "90%",
                    status: r.status,
                    color: "text-cyber-accent"
                }));
                // update local state
                setStats(prev => ({
                    ...prev,
                    recent_alerts: filteredMapping.length ? filteredMapping : prev.recent_alerts
                }));
                if (filteredMapping.length === 0) window.alert("No active alerts in this region.");
            } catch (err) {
                console.error(err);
            }
        }
    };

    const COLORS = ['#00f0ff', '#58a6ff', '#8b949e', '#ff3e3e', '#d29922'];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-cyber-dark/95 border border-white/10 p-4 rounded-lg shadow-xl backdrop-blur-md">
                    <p className="text-sm font-semibold mb-2 text-white">{label}</p>
                    <div className="flex flex-col gap-1">
                        {payload.map((entry, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
                                <span className="text-xs text-cyber-muted capitalize">{entry.name}:</span>
                                <span className="text-xs font-mono font-bold text-white">{entry.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            );
        }
        return null;
    };

    if (loading) return (
        <div className='flex items-center justify-center h-full text-cyber-accent animate-pulse'>
            <Shield className="mr-3 " size={32} />
            Scaning Intelligence Network...
        </div>
    );

    return (
        <div className="p-8 pb-16 flex flex-col gap-8 w-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold mb-1">Command Dashboard</h2>
                    <p className="text-cyber-muted text-sm flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-cyber-success animate-pulse"></span>
                        Real-time Cyber Intelligence Operational
                    </p>
                </div>
                <div className="flex gap-3">
                    <button onClick={handleFilterRegion} className="flex items-center gap-2 px-4 py-2 bg-cyber-panel/60 border border-white/5 rounded-lg text-sm hover:border-white/20 transition-all">
                        <Search size={16} /> Filter Region
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-cyber-accent text-cyber-dark font-bold rounded-lg text-sm transition-all hover:shadow-glow">
                        <Download size={16} /> Export Intel
                    </button>
                </div>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Complaints', value: stats?.total_complaints || 0, trend: '+12%', color: 'cyber-accent', icon: <Search size={24} /> },
                    { label: 'Active Fraud Cases', value: stats?.active_cases || 0, trend: '+5%', color: 'cyber-indigo', icon: <TrendingUp size={24} /> },
                    { label: 'High-Risk Zones', value: stats?.high_risk_zones || 0, trend: 'Stable', color: 'cyber-danger', icon: <AlertTriangle size={24} /> },
                    { label: 'System Accuracy', value: '94.2%', trend: '+0.5%', color: 'cyber-success', icon: <Shield size={24} /> },
                ].map((card, i) => (
                    <div key={i} className="stat-card group hover:border-cyber-accent/30 transition-all cursor-default">
                        <div className={`p-3 rounded-lg bg-cyber-panel border border-white/5 w-fit mb-4 group-hover:shadow-glow transition-all`}>
                            <div className={`text-${card.color}`}>
                                {card.icon}
                            </div>
                        </div>
                        <span className="text-cyber-muted text-xs font-semibold uppercase tracking-widest">{card.label}</span>
                        <div className="flex items-baseline gap-3 mt-1">
                            <span className="text-3xl font-bold font-mono">{card.value}</span>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/5 text-cyber-success">{card.trend}</span>
                        </div>
                        <div className={`absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity text-${card.color}`}>
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Trend Chart */}
                <div className="lg:col-span-2 glass-panel p-6">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="font-bold">Fraud Occurrence & Prediction Trend</h3>
                        <div className="flex gap-4 text-xs">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-cyber-accent"></div> Actual</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-cyber-indigo"></div> Predicted</div>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats?.trends}>
                                <defs>
                                    <linearGradient id="colorComplaints" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#00f0ff" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff11" vertical={false} />
                                <XAxis dataKey="name" stroke="#ffffff44" fontSize={11} tickMargin={10} axisLine={false} tickLine={false} />
                                <YAxis stroke="#ffffff44" fontSize={11} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="complaints" stroke="#00f0ff" strokeWidth={3} fillOpacity={1} fill="url(#colorComplaints)" />
                                <Area type="monotone" dataKey="predicted" stroke="#58a6ff" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Distribution Chart */}
                <div className="glass-panel p-6 flex flex-col">
                    <h3 className="font-bold mb-8">Fraud Vector Distribution</h3>
                    <div className="flex-1 h-[250px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={stats?.fraud_types}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {stats?.fraud_types.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend
                                    verticalAlign="bottom"
                                    align="center"
                                    iconType="circle"
                                    formatter={(value) => <span className="text-[10px] text-cyber-muted font-medium">{value}</span>}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Alerts Table (Simulated) */}
            <div className="glass-panel overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <h3 className="font-bold">Urgent Risk Intercepts</h3>
                    <span className="text-xs px-2 py-1 rounded bg-cyber-danger/10 border border-cyber-danger/30 text-cyber-danger font-bold uppercase animate-pulse">Critical Priority</span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/5 text-cyber-muted text-[10px] uppercase tracking-widest font-bold">
                                <th className="px-6 py-4">Threat Type</th>
                                <th className="px-6 py-4">Location</th>
                                <th className="px-6 py-4">Est. Risk Score</th>
                                <th className="px-6 py-4">Protocol Status</th>
                                <th className="px-6 py-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {(stats?.recent_alerts || []).map((row, i) => (
                                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4 font-semibold">{row.type}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <MapPin size={14} className="text-cyber-accent" />
                                            {row.loc}
                                        </div>
                                    </td>
                                    <td className={`px-6 py-4 font-mono font-bold ${row.color}`}>{row.risk}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 rounded-full bg-white/5 text-[10px] border border-white/5">
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button onClick={() => alert(`Threat Intelligence Report:\n\nType: ${row.type}\nLocation: ${row.loc}\nEst. Risk Score: ${row.risk}\nCurrent Status: ${row.status}\n\nAction: Deploying automatic counter-measures and alerting local sector.`)} className="p-1 hover:text-cyber-accent transition-colors">
                                            <ChevronRight size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
