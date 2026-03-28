import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
    BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Map as MapIcon, Layers, Filter, Activity, Zap, Cpu } from 'lucide-react';
import axios from 'axios';

// Leaflet fix for marker icons
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const Analytics = () => {
    const [hotspots, setHotspots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [darkLayer, setDarkLayer] = useState(true);

    useEffect(() => {
        const fetchHotspots = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/analytics/hotspots');
                setHotspots(res.data);
            } catch (err) {
                console.error("Failed to fetch hotspots", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHotspots();
    }, []);

    const amountDist = [
        { range: '0-10k', value: 400, color: '#d29922' },
        { range: '10k-30k', value: 300, color: '#00f0ff' },
        { range: '30k-50k', value: 200, color: '#58a6ff' },
        { range: '50k+', value: 100, color: '#ff3e3e' },
    ];

    const radarData = [
        { subject: 'Speed', A: 120, B: 110, fullMark: 150 },
        { subject: 'Volume', A: 98, B: 130, fullMark: 150 },
        { subject: 'Risk', A: 86, B: 130, fullMark: 150 },
        { subject: 'Recovery', A: 99, B: 100, fullMark: 150 },
        { subject: 'Detection', A: 85, B: 90, fullMark: 150 },
    ];

    return (
        <div className="p-8 pb-16 flex flex-col gap-8 w-full">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold mb-1">Advanced Spatial Intelligence</h2>
                    <p className="text-cyber-muted text-sm flex items-center gap-2">Geospatial analysis and multi-dimensional crime indexing.</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setDarkLayer(!darkLayer)} className="cyber-button py-1.5 flex items-center gap-2 text-xs uppercase font-bold tracking-widest"><Layers size={14} /> Layers</button>
                    <button className="cyber-button py-1.5 flex items-center gap-2 text-xs uppercase font-bold tracking-widest"><Filter size={14} /> Analysis Filter</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-250px)]">
                {/* Map Section */}
                <div className="lg:col-span-2 glass-panel overflow-hidden relative border border-cyber-accent/20">
                    <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-2">
                        <div className="glass-panel p-3 bg-cyber-dark/80 backdrop-blur-xl border-white/10 flex items-center gap-4">
                            <div className="flex items-center gap-2 px-3 py-1 bg-cyber-danger/10 border border-cyber-danger/30 rounded text-[10px] text-cyber-danger font-bold uppercase tracking-wider">
                                <Activity size={10} /> Active Hotspots
                            </div>
                            <div className="w-px h-4 bg-white/10"></div>
                            <span className="text-xs font-mono">LAT: 13.0405 | LON: 80.2337</span>
                        </div>
                    </div>

                    <MapContainer center={[13.0489, 80.35]} zoom={11} className="h-full w-full">
                        <TileLayer
                            url={darkLayer ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"}
                            attribution='&copy; CARTO'
                        />
                        {hotspots.map((loc, i) => (
                            <CircleMarker
                                key={i}
                                center={[loc.lat, loc.lon]}
                                radius={loc.count * 0.5}
                                pathOptions={{
                                    fillColor: loc.intensity > 0.7 ? '#ff3e3e' : loc.intensity > 0.5 ? '#d29922' : '#00f0ff',
                                    color: loc.intensity > 0.7 ? '#ff3e3e' : loc.intensity > 0.5 ? '#d29922' : '#00f0ff',
                                    weight: 1,
                                    fillOpacity: loc.intensity
                                }}
                            >
                                <Popup className="cyber-popup">
                                    <div className="p-2">
                                        <h4 className="font-bold text-cyber-dark">{loc.name}</h4>
                                        <p className="text-xs text-cyber-danger font-bold uppercase tracking-tighter">Confidence Index: {(loc.intensity * 100).toFixed(0)}%</p>
                                        <div className="w-full h-1 bg-gray-200 mt-2 rounded">
                                            <div className="h-full bg-cyber-danger rounded" style={{ width: `${loc.intensity * 100}%` }}></div>
                                        </div>
                                        <p className="text-[10px] text-gray-500 mt-2 font-mono">INCIDENTS: {loc.count}</p>
                                        <p className="text-[10px] text-gray-400 font-mono">COORDS: {loc.lat}, {loc.lon}</p>
                                    </div>
                                </Popup>
                            </CircleMarker>
                        ))}
                    </MapContainer>
                </div>

                {/* Analytics Side Panel */}
                <div className="flex flex-col gap-6 overflow-y-auto pr-2">
                    {/* Amount Box Plot Simulation */}
                    <div className="glass-panel p-6 flex flex-col gap-4">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-cyber-muted flex items-center gap-2">
                            <Zap size={14} className="text-cyber-accent" /> Withdrawal Distribution
                        </h3>
                        <div className="h-[180px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={amountDist}>
                                    <XAxis dataKey="range" hide />
                                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} content={({ payload }) => {
                                        if (payload && payload.length) return (
                                            <div className="bg-cyber-dark border border-white/10 p-2 text-[10px] rounded shadow-xl">
                                                {payload[0].payload.range}: <span className="text-cyber-accent font-bold">{payload[0].value} cases</span>
                                            </div>
                                        )
                                    }} />
                                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                        {amountDist.map((entry, index) => (
                                            <Cell fill={entry.color} key={index} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Pattern Complexity Radar */}
                    <div className="glass-panel p-6 flex flex-col gap-4">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-cyber-muted flex items-center gap-2">
                            <Cpu size={14} className="text-cyber-indigo" /> Pattern Multi-Index
                        </h3>
                        <div className="h-[220px] w-full mt-2">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                    <PolarGrid stroke="#ffffff11" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#ffffff44', fontSize: 10 }} />
                                    <Radar
                                        name="Current Cluster"
                                        dataKey="A"
                                        stroke="#00f0ff"
                                        fill="#00f0ff"
                                        fillOpacity={0.4}
                                    />
                                    <Radar
                                        name="Industry Avg"
                                        dataKey="B"
                                        stroke="#58a6ff"
                                        fill="#58a6ff"
                                        fillOpacity={0.2}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-panel p-6 bg-cyber-indigo/10 border-cyber-indigo/30">
                        <h4 className="font-bold text-sm mb-2">Automated Report Generator</h4>
                        <p className="text-[10px] text-cyber-muted mb-4 leading-relaxed">System has compiled a spatial-temporal analysis for the Chennai South cluster. Ready for export.</p>
                        <button className="w-full py-2 bg-white/5 border border-white/10 rounded font-bold text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                            Compile Intel PDF
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
