import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Calendar, Users, TrendingUp, Zap, ArrowUpRight } from 'lucide-react';
import { getDashboardStats } from '../services/eventService';
import AdminLayout from '../AdminLayout';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface Stats {
    totalEvents: number; activeEvents: number; closedEvents: number; totalRegistrations: number;
    recentEvents: Array<{ _id: string; eventName: string; date: string; currentParticipants: number; maxParticipants: number; status: string }>;
}

function CountUp({ target }: { target: number }) {
    const [count, setCount] = useState(0);
    const ref = useRef(false);
    useEffect(() => {
        if (ref.current || target === 0) return;
        ref.current = true;
        let start = 0;
        const step = Math.ceil(target / 30);
        const timer = setInterval(() => {
            start = Math.min(start + step, target);
            setCount(start);
            if (start >= target) clearInterval(timer);
        }, 40);
        return () => clearInterval(timer);
    }, [target]);
    return <>{count}</>;
}

export default function Dashboard() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getDashboardStats().then(res => { setStats(res.data); setLoading(false); });
    }, []);

    const statCards = stats ? [
        { label: 'Total Events', value: stats.totalEvents, icon: <Calendar size={22} />, color: '#7c3aed', bg: 'rgba(124,58,237,0.2)' },
        { label: 'Active Events', value: stats.activeEvents, icon: <Zap size={22} />, color: '#10b981', bg: 'rgba(16,185,129,0.2)' },
        { label: 'Closed Events', value: stats.closedEvents, icon: <BarChart3 size={22} />, color: '#f59e0b', bg: 'rgba(245,158,11,0.2)' },
        { label: 'Total Registrations', value: stats.totalRegistrations, icon: <Users size={22} />, color: '#3b82f6', bg: 'rgba(59,130,246,0.2)' },
    ] : [];

    const chartData = stats?.recentEvents.map(e => ({
        name: e.eventName.length > 14 ? e.eventName.slice(0, 14) + '…' : e.eventName,
        registered: e.currentParticipants,
        capacity: e.maxParticipants,
    })) || [];

    if (loading) return <AdminLayout title="Dashboard"><div className="spinner" /></AdminLayout>;

    return (
        <AdminLayout title="Dashboard" subtitle="Welcome back! Here's your overview.">
            {/* Stat Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: '20px', marginBottom: '32px' }}>
                {statCards.map((card, i) => (
                    <motion.div key={card.label} className="stat-card"
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '13px', background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: card.color }}>
                                {card.icon}
                            </div>
                            <ArrowUpRight size={16} color="var(--text-muted)" />
                        </div>
                        <div style={{ fontSize: '2.4rem', fontWeight: 900, color: card.color, marginBottom: '4px' }}>
                            <CountUp target={card.value} />
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>{card.label}</div>
                    </motion.div>
                ))}
            </div>

            {/* Chart */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="glass-card" style={{ padding: '28px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                    <TrendingUp size={18} color="var(--purple-light)" />
                    <h2 style={{ fontWeight: 700, fontSize: '1.05rem' }}>Event Capacity Overview</h2>
                </div>
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={chartData} barGap={6}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '10px', color: 'var(--text-primary)' }} />
                            <Bar dataKey="registered" name="Registered" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="capacity" name="Capacity" fill="rgba(59,130,246,0.5)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>No events to display yet.</div>
                )}
            </motion.div>

            {/* Recent Events */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                className="glass-card" style={{ overflow: 'hidden' }}>
                <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Calendar size={16} color="var(--purple-light)" />
                    <h2 style={{ fontWeight: 700, fontSize: '1rem' }}>Recent Events</h2>
                </div>
                <table className="data-table">
                    <thead><tr><th>Event</th><th>Date</th><th>Participants</th><th>Status</th></tr></thead>
                    <tbody>
                        {stats?.recentEvents.length === 0 ? (
                            <tr><td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No events created yet.</td></tr>
                        ) : stats?.recentEvents.map(e => (
                            <tr key={e._id}>
                                <td><strong>{e.eventName}</strong></td>
                                <td>{new Date(e.date).toLocaleDateString()}</td>
                                <td>{e.currentParticipants} / {e.maxParticipants}</td>
                                <td><span className={`badge badge-${e.status.toLowerCase()}`}>{e.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
        </AdminLayout>
    );
}
