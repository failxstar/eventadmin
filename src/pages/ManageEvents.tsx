import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit3, Trash2, Users, Calendar, MapPin, Zap, X, Check, Search, Plus } from 'lucide-react';
import { getEvents, deleteEvent, updateEvent } from '../services/eventService';
import AdminLayout from '../AdminLayout';

interface Event {
    _id: string; eventName: string; description: string; date: string;
    venue: string; maxParticipants: number; currentParticipants: number; status: string;
}

export default function ManageEvents() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [editEvent, setEditEvent] = useState<Event | null>(null);
    const [deleting, setDeleting] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const fetchEvents = () => getEvents().then(res => { setEvents(res.data); setLoading(false); });
    useEffect(() => { fetchEvents(); }, []);

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this event? All registrations will be removed.')) return;
        setDeleting(id);
        try { await deleteEvent(id); await fetchEvents(); } finally { setDeleting(null); }
    };

    const handleSave = async () => {
        if (!editEvent) return;
        setSaving(true);
        try {
            await updateEvent(editEvent._id, { eventName: editEvent.eventName, description: editEvent.description, date: editEvent.date, venue: editEvent.venue, maxParticipants: editEvent.maxParticipants, status: editEvent.status });
            setEditEvent(null);
            await fetchEvents();
        } finally { setSaving(false); }
    };

    const filtered = events.filter(e => e.eventName.toLowerCase().includes(search.toLowerCase()) || e.venue.toLowerCase().includes(search.toLowerCase()));

    return (
        <AdminLayout title="Manage Events" subtitle="View, edit, and delete your events">
            <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', alignItems: 'center' }}>
                <div style={{ position: 'relative', flex: 1, maxWidth: '360px' }}>
                    <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input className="form-input" style={{ paddingLeft: '36px' }} placeholder="Search events..."
                        value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <button className="btn-primary" onClick={() => navigate('/create-event')}><Plus size={14} /> New Event</button>
            </div>

            {loading ? <div className="spinner" /> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px,1fr))', gap: '20px' }}>
                    {filtered.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', gridColumn: '1/-1', textAlign: 'center', padding: '60px' }}>No events found.</p>
                    ) : filtered.map((event, i) => (
                        <motion.div key={event._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06 }} className="glass-card"
                            style={{ padding: '24px', cursor: 'default', transition: 'all 0.3s' }}
                            whileHover={{ y: -3, borderColor: 'rgba(124,58,237,0.3)' } as never}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                                <h3 style={{ fontWeight: 700, fontSize: '1.05rem', flex: 1, marginRight: '12px' }}>{event.eventName}</h3>
                                <span className={`badge badge-${event.status.toLowerCase()}`}>{event.status}</span>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{event.description}</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                    <Calendar size={12} />{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                    <MapPin size={12} />{event.venue}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                    <Users size={12} />{event.currentParticipants} / {event.maxParticipants} participants
                                </div>
                            </div>
                            {/* Progress bar */}
                            <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden', marginBottom: '20px' }}>
                                <div style={{ height: '100%', width: `${Math.min((event.currentParticipants / event.maxParticipants) * 100, 100)}%`, background: 'var(--gradient)', borderRadius: '3px', transition: 'width 0.5s ease' }} />
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button className="btn-outline" style={{ flex: 1, justifyContent: 'center', padding: '8px', fontSize: '0.82rem' }}
                                    onClick={() => setEditEvent(event)}><Edit3 size={13} /> Edit</button>
                                <button className="btn-outline" style={{ flex: 1, justifyContent: 'center', padding: '8px', fontSize: '0.82rem', color: '#a855f7', borderColor: 'rgba(168,85,247,0.3)' }}
                                    onClick={() => navigate(`/participants/${event._id}`)}><Users size={13} /> Participants</button>
                                <button className="btn-danger" style={{ padding: '8px 12px' }}
                                    onClick={() => handleDelete(event._id)} disabled={deleting === event._id}>
                                    {deleting === event._id ? '...' : <Trash2 size={13} />}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Edit Modal */}
            <AnimatePresence>
                {editEvent && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', backdropFilter: 'blur(8px)' }}>
                        <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                            className="glass-card" style={{ padding: '36px', width: '100%', maxWidth: '560px', maxHeight: '90vh', overflowY: 'auto' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
                                <h2 style={{ fontWeight: 800, fontSize: '1.2rem' }}><Zap size={18} style={{ marginRight: 8, verticalAlign: 'middle', color: 'var(--purple-light)' }} />Edit Event</h2>
                                <button onClick={() => setEditEvent(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={20} /></button>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Event Name</label>
                                <input className="form-input" value={editEvent.eventName} onChange={e => setEditEvent(p => ({ ...p!, eventName: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea className="form-input" value={editEvent.description} onChange={e => setEditEvent(p => ({ ...p!, description: e.target.value }))} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Date</label>
                                    <input type="datetime-local" className="form-input" value={editEvent.date.slice(0, 16)} onChange={e => setEditEvent(p => ({ ...p!, date: e.target.value }))} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Max Participants</label>
                                    <input type="number" className="form-input" min={1} value={editEvent.maxParticipants} onChange={e => setEditEvent(p => ({ ...p!, maxParticipants: Number(e.target.value) }))} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Venue</label>
                                <input className="form-input" value={editEvent.venue} onChange={e => setEditEvent(p => ({ ...p!, venue: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Status</label>
                                <select className="form-input" value={editEvent.status} onChange={e => setEditEvent(p => ({ ...p!, status: e.target.value }))}>
                                    <option value="Open">Open</option>
                                    <option value="Closed">Closed</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={handleSave} disabled={saving}>
                                    {saving ? '...' : <><Check size={14} /> Save Changes</>}
                                </button>
                                <button className="btn-outline" onClick={() => setEditEvent(null)}>Cancel</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
}
