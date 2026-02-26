import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, Mail, Calendar, User } from 'lucide-react';
import { getParticipants, getEvents } from '../services/eventService';
import AdminLayout from '../AdminLayout';

interface Participant {
    _id: string;
    userId: { _id: string; name: string; email: string };
    eventId: { _id: string; eventName: string };
    createdAt: string;
}

interface Event { _id: string; eventName: string; }

export default function Participants() {
    const { eventId } = useParams<{ eventId: string }>();
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const [selectedEventId, setSelectedEventId] = useState(eventId || '');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getEvents().then(res => {
            setEvents(res.data);
            if (!eventId && res.data.length > 0) setSelectedEventId(res.data[0]._id);
        });
    }, []);

    useEffect(() => {
        if (!selectedEventId) return;
        setLoading(true);
        getParticipants(selectedEventId).then(res => { setParticipants(res.data); setLoading(false); });
    }, [selectedEventId]);

    const selectedEvent = events.find(e => e._id === selectedEventId);

    return (
        <AdminLayout title="Participants" subtitle="View all event participants">
            <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <button className="btn-outline" style={{ padding: '8px 14px', fontSize: '0.82rem' }} onClick={() => navigate('/events')}>
                    <ArrowLeft size={13} /> Back
                </button>
                <select className="form-input" style={{ maxWidth: '320px', padding: '10px 14px' }}
                    value={selectedEventId} onChange={e => setSelectedEventId(e.target.value)}>
                    {events.map(e => <option key={e._id} value={e._id}>{e.eventName}</option>)}
                </select>
            </div>

            {selectedEvent && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--purple-light)' }}>
                        <Users size={18} />
                    </div>
                    <div>
                        <h2 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{selectedEvent.eventName}</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{participants.length} participant{participants.length !== 1 ? 's' : ''} registered</p>
                    </div>
                </div>
            )}

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card" style={{ overflow: 'hidden' }}>
                {loading ? <div className="spinner" /> : participants.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
                        <Users size={40} style={{ marginBottom: '12px', opacity: 0.4 }} />
                        <p>No participants registered for this event yet.</p>
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Registered On</th>
                            </tr>
                        </thead>
                        <tbody>
                            {participants.map((p, i) => (
                                <motion.tr key={p._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                                    <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(124,58,237,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: 'var(--purple-light)', flexShrink: 0 }}>
                                                <User size={14} />
                                            </div>
                                            <strong>{p.userId?.name || 'Unknown'}</strong>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <Mail size={12} color="var(--text-muted)" />{p.userId?.email || '—'}
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <Calendar size={12} color="var(--text-muted)" />{new Date(p.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </motion.div>
        </AdminLayout>
    );
}
