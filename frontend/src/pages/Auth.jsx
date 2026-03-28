import React, { useState } from 'react';
import { Shield, Lock, User, Terminal, Cpu, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Auth = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [credentials, setCredentials] = useState({ username: '', password: '', role: 'analyst' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate authentication
        setTimeout(() => {
            setLoading(false);
            onLogin(credentials);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-cyber-dark flex items-center justify-center relative overflow-hidden grid-bg px-4">
            {/* Decorative background elements */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-cyber-accent/10 rounded-full blur-[100px] animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-cyber-indigo/10 rounded-full blur-[100px] animate-pulse-slow"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="flex flex-col items-center mb-10">
                    <div className="w-20 h-20 rounded-2xl bg-cyber-accent/10 border border-cyber-accent/30 flex items-center justify-center mb-6 shadow-glow relative group">
                        <Shield className="text-cyber-accent group-hover:scale-110 transition-transform" size={40} />
                        <div className="absolute -inset-1 bg-cyber-accent/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <h1 className="text-4xl font-black tracking-tighter text-white mb-2">CYBER-INTEL <span className="text-cyber-accent">v2.0</span></h1>
                    <p className="text-cyber-muted font-mono text-xs uppercase tracking-[0.4em]">Predictive Intelligence System</p>
                </div>

                <div className="glass-panel p-8 border border-white/10 relative overflow-hidden">
                    {/* Header line */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyber-accent to-transparent"></div>

                    <div className="flex gap-4 mb-8">
                        <button
                            onClick={() => setIsLogin(true)}
                            className={`flex-1 pb-2 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${isLogin ? 'border-cyber-accent text-cyber-accent' : 'border-transparent text-cyber-muted'}`}
                        >
                            Access Terminal
                        </button>
                        <button
                            onClick={() => setIsLogin(false)}
                            className={`flex-1 pb-2 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${!isLogin ? 'border-cyber-accent text-cyber-accent' : 'border-transparent text-cyber-muted'}`}
                        >
                            Request Clearance
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-cyber-muted uppercase tracking-widest ml-1">Authentication ID</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User size={16} className="text-cyber-muted group-focus-within:text-cyber-accent transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    className="block w-full pl-10 pr-3 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/20 outline-none focus:border-cyber-accent/50 focus:bg-cyber-accent/5 transition-all text-sm font-mono"
                                    placeholder="Enter your UID..."
                                    value={credentials.username}
                                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-cyber-muted uppercase tracking-widest ml-1">Secure Passkey</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock size={16} className="text-cyber-muted group-focus-within:text-cyber-accent transition-colors" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    className="block w-full pl-10 pr-3 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/20 outline-none focus:border-cyber-accent/50 focus:bg-cyber-accent/5 transition-all text-sm font-mono"
                                    placeholder="••••••••"
                                    value={credentials.password}
                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                />
                            </div>
                        </div>

                        {!isLogin && (
                            <div className="space-y-2 animate-in fade-in duration-500">
                                <label className="text-[10px] font-bold text-cyber-muted uppercase tracking-widest ml-1">Sector Role</label>
                                <select
                                    className="block w-full px-3 py-3 bg-white/5 border border-white/10 rounded-lg text-white outline-none focus:border-cyber-accent/50 transition-all text-sm"
                                    value={credentials.role}
                                    onChange={(e) => setCredentials({ ...credentials, role: e.target.value })}
                                >
                                    <option value="analyst">Field Analyst</option>
                                    <option value="admin">Command Officer</option>
                                    <option value="security">Bank Security Lead</option>
                                </select>
                            </div>
                        )}

                        <button
                            disabled={loading}
                            className="w-full mt-4 h-12 relative group bg-cyber-accent text-cyber-dark font-black uppercase text-xs tracking-[0.2em] rounded-lg overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] disabled:opacity-50"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <Cpu size={18} className="animate-spin" /> VERIFYING...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    {isLogin ? <Terminal size={18} /> : <Zap size={18} />}
                                    {isLogin ? 'Establish Handshake' : 'Request Access'}
                                </span>
                            )}
                            <div className="absolute top-[-100%] left-[-100%] w-[300%] h-[300%] bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-45 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/5">
                        <div className="flex items-center justify-between text-[10px] text-cyber-muted font-mono">
                            <span className="flex items-center gap-1"><Shield size={10} /> RSA-4096 ENCRYPTED</span>
                            <span className="flex items-center gap-1 active:text-cyber-accent cursor-pointer">FORGOT PASSKEY?</span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-cyber-muted text-[10px] font-mono leading-relaxed opacity-50">
                        AUTHORIZED PERSONNEL ONLY. SYSTEM ACCESS IS MONITORED.<br />
                        UNAUTHORIZED ACCESS ATTEMPTS WILL BE LOGGED.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
