import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, Calendar, Plus, Users, LogOut, Settings, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
    { icon: <BarChart3 size={18} />, label: 'Dashboard', to: '/dashboard' },
    { icon: <Calendar size={18} />, label: 'Manage Events', to: '/events' },
    { icon: <Plus size={18} />, label: 'Create Event', to: '/create-event' },
    { icon: <Users size={18} />, label: 'Participants', to: '/participants' },
];

export default function Sidebar() {
    const { admin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => { logout(); navigate('/login'); };

    return (
        <motion.aside className="admin-sidebar" initial={{ x: -260 }} animate={{ x: 0 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}>
            <div className="sidebar-logo">
                <a href="/dashboard" className="gradient-text">⚡ EventHub</a>
                <span className="sidebar-badge"><Shield size={10} style={{ marginRight: 3, verticalAlign: 'middle' }} />Admin</span>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section-title">Navigation</div>
                {navItems.map(item => (
                    <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
                        {item.icon}
                        {item.label}
                    </NavLink>
                ))}
                <div className="nav-section-title" style={{ marginTop: 12 }}>System</div>
                <div className="nav-item" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                    <Settings size={18} /> Settings
                </div>
            </nav>

            <div className="sidebar-footer">
                <div style={{ marginBottom: '16px', padding: '12px', background: 'rgba(255,255,255,0.04)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '2px' }}>{admin?.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{admin?.email}</div>
                </div>
                <button className="btn-danger" style={{ width: '100%', justifyContent: 'center' }} onClick={handleLogout}>
                    <LogOut size={14} /> Sign Out
                </button>
            </div>
        </motion.aside>
    );
}
