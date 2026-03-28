import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Prediction from './pages/Prediction';
import Analytics from './pages/Analytics';
import ModelIntel from './pages/ModelIntel';
import Auth from './pages/Auth';
import { MessageSquare, Bell, Zap, ShieldCheck, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isAiOpen, setIsAiOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [user, setUser] = useState(null);

    // Persist login state
    useEffect(() => {
        const savedUser = localStorage.getItem('cyber_user');
        if (savedUser) setUser(JSON.parse(savedUser));
    }, []);

    const handleLogin = (credentials) => {
        const userData = { ...credentials, id: '8824-X', lastLogin: new Date().toISOString() };
        setUser(userData);
        localStorage.setItem('cyber_user', JSON.stringify(userData));
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('cyber_user');
    };

    const [messages, setMessages] = useState([
        { role: 'ai', content: `Hello ${user?.username || 'Analyst'}. I've detected a subtle pattern in UPI transactions within the Chennai Central sector. Would you like a risk analysis?` }
    ]);
    const [inputValue, setInputValue] = useState('');

    const handleSendMessage = (e) => {
        if (e.key !== 'Enter' || !inputValue.trim()) return;

        const newMessages = [...messages, { role: 'user', content: inputValue }];
        setMessages(newMessages);
        setInputValue('');

        // Simulate AI response
        setTimeout(() => {
            let response = "I am processing the intelligence vectors. Could you specify the exact threat protocol you need assistance with?";
            const inputLower = inputValue.toLowerCase();
            
            if (inputLower.includes('risk') || inputLower.includes('score')) {
                 response = "Currently, the predictive Neural Core tags T Nagar and Central Station as HIGH RISK (92% probability) for ATM Skimming operations over the next 4 hours.";
            } else if (inputLower.includes('help') || inputLower.includes('what can you do')) {
                 response = "I am CYBER-INTEL AI. I can calculate geospatial threat hot-spots, evaluate real-time transaction risks, verify system uptime, or detail ongoing fraud investigations. What do you need?";
            } else if (inputLower.includes('accuracy') || inputLower.includes('model') || inputLower.includes('train')) {
                 response = "The active RandomForest telemetry shows a 94.2% accuracy matrix. Precision is stable and the confusion matrix highlights minimal false positives. Standard protocols are optimal.";
            } else if (inputLower.includes('hi') || inputLower.includes('hello')) {
                 response = `Greetings Analyst. All secure encryptions are active. Awaiting your query.`;
            } else if (inputLower.includes('block') || inputLower.includes('counter')) {
                 response = "Counter-measures loaded. Shall I initiate a geographic API block on Sector 7 nodes? This requires command override.";
            } else if (inputLower.includes('yes') || inputLower.includes('do it')) {
                 response = "Executing geographic lock... Done. Sector nodes are temporarily isolated.";
            } else if (inputLower.includes('map') || inputLower.includes('hotspot')) {
                 response = "Navigate to the 'Analytics' tab on the left to view the interactive live geospatial threat map.";
            }

            setMessages(prev => [...prev, { role: 'ai', content: response }]);
        }, 1200);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return <Dashboard />;
            case 'prediction': return <Prediction />;
            case 'analytics': return <Analytics />;
            case 'model': return <ModelIntel />;
            default: return <Dashboard />;
        }
    };

    if (!user) {
        return <Auth onLogin={handleLogin} />;
    }

    return (
        <div className="flex min-h-screen bg-cyber-dark text-white grid-bg">
            <Navbar activeTab={activeTab} setTab={setActiveTab} onLogout={handleLogout} user={user} />

            <main className="flex-1 flex flex-col h-screen overflow-y-auto relative">
                {/* Top Header/Utility bar */}
                <header className="h-16 border-b border-white/5 px-8 flex items-center justify-between sticky top-0 bg-cyber-dark/40 backdrop-blur-md z-40">
                    <div className="flex items-center gap-4 text-xs font-mono text-cyber-muted">
                        <span className="flex items-center gap-1.5"><Zap size={12} className="text-cyber-accent" /> SYSTEM SECURE</span>
                        <span className="w-px h-3 bg-white/10"></span>
                        <span className="animate-pulse">DECRYPTION ENGINE: ACTIVE</span>
                        <span className="w-px h-3 bg-white/10"></span>
                        <span>Uptime: 99.9%</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="relative text-cyber-muted hover:text-white transition-colors">
                                <Bell size={20} />
                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyber-danger rounded-full border-2 border-cyber-dark animate-ping opacity-50"></span>
                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyber-danger rounded-full border-2 border-cyber-dark"></span>
                            </button>
                            <AnimatePresence>
                                {isNotifOpen && (
                                    <motion.div initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }} className="absolute right-0 top-12 w-80 glass-panel border border-cyber-accent/30 shadow-glow p-4 z-50 flex flex-col gap-4">
                                        <div className="flex items-center justify-between border-b border-white/10 pb-2">
                                            <h4 className="text-[10px] font-bold text-cyber-muted uppercase tracking-widest">Network Intercepts</h4>
                                            <span className="text-[10px] bg-cyber-danger/20 text-cyber-danger px-2 py-0.5 rounded font-bold">1 NEW</span>
                                        </div>
                                        <div className="flex flex-col gap-3">
                                            <div className="flex gap-3 items-start p-2 rounded bg-cyber-danger/5 hover:bg-cyber-danger/10 transition-colors cursor-pointer border-l-2 border-cyber-danger">
                                                <span className="w-2 h-2 mt-1.5 rounded-full bg-cyber-danger shadow-[0_0_8px_red]"></span>
                                                <div>
                                                    <p className="text-[10px] font-bold text-white uppercase">High Risk ATM Skimming</p>
                                                    <p className="text-[10px] text-cyber-muted mt-1 leading-relaxed">T Nagar Cluster identified 92% match to prior threat pattern.</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-3 items-start p-2 rounded hover:bg-white/5 transition-colors cursor-pointer border-l-2 border-cyber-warning/50">
                                                <span className="w-2 h-2 mt-1.5 rounded-full bg-cyber-warning"></span>
                                                <div>
                                                    <p className="text-[10px] font-bold text-white uppercase">System Matrix Sync</p>
                                                    <p className="text-[10px] text-cyber-muted mt-1 leading-relaxed">RandomForest model successfully retrained globally.</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-3 items-start p-2 rounded hover:bg-white/5 transition-colors cursor-pointer border-l-2 border-cyber-accent/50">
                                                <span className="w-2 h-2 mt-1.5 rounded-full bg-cyber-accent"></span>
                                                <div>
                                                    <p className="text-[10px] font-bold text-white uppercase">Auth Verification</p>
                                                    <p className="text-[10px] text-cyber-muted mt-1 leading-relaxed">Analyst 8824-X securely connected via local node.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-cyber-panel/60 border border-white/10 rounded-full text-[10px] font-bold tracking-widest text-cyber-success">
                            <ShieldCheck size={14} /> {user.role?.toUpperCase() || 'ANALYST'} AUTH
                        </div>
                    </div>
                </header>

                {/* Dynamic Content */}
                {renderContent()}

                {/* AI Assistant FAB */}
                <div className="fixed bottom-8 right-8 z-50">
                    <AnimatePresence>
                        {isAiOpen && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                className="absolute bottom-20 right-0 w-80 h-[450px] glass-panel border border-cyber-accent/30 shadow-glow flex flex-col overflow-hidden"
                            >
                                <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-cyber-accent/10">
                                    <div className="w-8 h-8 rounded-full bg-cyber-accent flex items-center justify-center text-cyber-dark shadow-glow">
                                        <Cpu size={18} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold">CYBER-INTEL AI</h4>
                                        <p className="text-[10px] text-cyber-accent animate-pulse">Neural net linked...</p>
                                    </div>
                                </div>
                                <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
                                    {messages.map((msg, idx) => (
                                        <div
                                            key={idx}
                                            className={`p-3 rounded-lg text-xs leading-relaxed max-w-[85%] ${msg.role === 'ai'
                                                ? 'bg-white/5 border border-white/5 self-start'
                                                : 'bg-cyber-accent/10 border border-cyber-accent/20 self-end text-right text-cyber-accent'
                                                }`}
                                        >
                                            {msg.content}
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 border-t border-white/10 bg-cyber-dark/50">
                                    <div className="relative">
                                        <input
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            onKeyDown={handleSendMessage}
                                            placeholder="Transmit command..."
                                            className="w-full bg-transparent border border-white/10 rounded-lg px-3 py-2.5 text-xs outline-none focus:border-cyber-accent transition-all pr-10"
                                        />
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-cyber-muted opacity-50">ENT</div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button
                        onClick={() => setIsAiOpen(!isAiOpen)}
                        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-glow transition-all transition-transform duration-300 ${isAiOpen ? 'bg-cyber-danger rotate-[135deg]' : 'bg-cyber-accent text-cyber-dark hover:scale-110'}`}
                    >
                        {isAiOpen ? <Zap size={24} /> : <MessageSquare size={24} />}
                    </button>
                </div>
            </main>
        </div>
    );
};

export default App;
