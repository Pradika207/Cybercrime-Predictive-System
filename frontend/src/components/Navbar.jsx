import { LayoutDashboard, Target, BarChart3, Shield, User, LogOut, Brain } from 'lucide-react';

const Navbar = ({ activeTab, setTab, onLogout, user }) => {
    const links = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', id: 'dashboard' },
        { icon: <Target size={20} />, label: 'Prediction', id: 'prediction' },
        { icon: <BarChart3 size={20} />, label: 'Analytics', id: 'analytics' },
        { icon: <Brain size={20} />, label: 'Neural Core', id: 'model' },
    ];

    return (
        <nav className="w-64 h-screen border-r border-white/5 bg-cyber-dark/80 backdrop-blur-xl flex flex-col p-6 sticky top-0 overflow-y-auto">
            <div className="flex items-center gap-3 mb-12">
                <div className="w-10 h-10 bg-cyber-accent/10 border border-cyber-accent rounded-lg flex items-center justify-center shadow-glow">
                    <Shield className="text-cyber-accent" size={24} />
                </div>
                <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-cyber-muted bg-clip-text text-transparent">
                    C.C.P.I.S
                </h1>
            </div>

            <div className="flex flex-col gap-2 flex-1">
                <p className="text-xs font-semibold text-cyber-muted uppercase tracking-widest mb-4 px-3">Intelligence</p>
                {links.map((link) => (
                    <button
                        key={link.id}
                        onClick={() => setTab(link.id)}
                        className={`nav-link ${activeTab === link.id ? 'active' : ''}`}
                    >
                        {link.icon}
                        <span className="font-medium">{link.label}</span>
                    </button>
                ))}
            </div>

            <div className="border-t border-white/5 pt-6 mt-6 flex flex-col gap-4">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-3 p-3 text-cyber-danger/70 hover:text-cyber-danger transition-colors group"
                >
                    <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                    <span className="font-bold text-xs uppercase tracking-widest">Terminate Session</span>
                </button>

                <div className="p-4 bg-cyber-panel/40 rounded-xl border border-white/5 flex items-center gap-3 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="w-8 h-8 rounded-full bg-cyber-indigo flex items-center justify-center">
                        <User size={16} className="text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold truncate max-w-[100px]">{user?.username || 'Analyst'}</span>
                        <span className="text-[10px] text-cyber-muted uppercase tracking-tighter">{user?.role || 'Field Ops'}</span>
                    </div>
                    <div className="ml-auto w-2 h-2 rounded-full bg-cyber-success shadow-[0_0_8px_rgba(63,185,80,0.6)]"></div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
