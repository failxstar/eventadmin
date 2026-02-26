import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Calendar, MapPin, Users, FileText, CheckCircle, Image } from 'lucide-react';
import { createEvent } from '../services/eventService';
import AdminLayout from '../AdminLayout';

export default function CreateEvent() {
    const [form, setForm] = useState({
        eventName: '', description: '', date: '', venue: '',
        maxParticipants: '', imageUrl: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm(p => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); setLoading(true);
        try {
            await createEvent({ ...form, maxParticipants: Number(form.maxParticipants) });
            setSuccess(true);
            setTimeout(() => navigate('/events'), 2500);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to create event.');
        } finally { setLoading(false); }
    };

    return (
        <AdminLayout title="Create Event" subtitle="Add a new event to the system">
            <AnimatePresence>
                {success && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
                        <motion.div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}
                            initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 15 }}>
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
                                <CheckCircle size={72} color="#10b981" style={{ marginBottom: '20px' }} />
                            </motion.div>
                            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>Event Created!</h2>
                            <p style={{ color: 'var(--text-secondary)' }}>Redirecting to manage events...</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="glass-card" style={{ padding: '40px', maxWidth: '720px' }}>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="form-label"><FileText size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />Event Name</label>
                            <input name="eventName" className="form-input" placeholder="e.g. Tech Summit 2026"
                                value={form.eventName} onChange={handleChange} required />
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="form-label"><FileText size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />Description</label>
                            <textarea name="description" className="form-input" placeholder="Describe the event, agenda, highlights..."
                                value={form.description} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label"><Calendar size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />Date & Time</label>
                            <input type="datetime-local" name="date" className="form-input"
                                value={form.date} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label"><Users size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />Max Participants</label>
                            <input type="number" name="maxParticipants" className="form-input" placeholder="e.g. 100"
                                min={1} value={form.maxParticipants} onChange={handleChange} required />
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="form-label"><MapPin size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />Venue</label>
                            <input name="venue" className="form-input" placeholder="e.g. Auditorium Hall A, IIT Bombay"
                                value={form.venue} onChange={handleChange} required />
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="form-label"><Image size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />Image URL (optional)</label>
                            <input name="imageUrl" className="form-input" placeholder="https://example.com/image.jpg"
                                value={form.imageUrl} onChange={handleChange} />
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                        <motion.button type="submit" className="btn-primary" style={{ padding: '13px 32px' }}
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} disabled={loading}>
                            {loading ? <span className="spinner" style={{ width: 18, height: 18, margin: 0, borderWidth: 2 }} /> : <><Plus size={16} /> Create Event</>}
                        </motion.button>
                        <button type="button" className="btn-outline" onClick={() => navigate('/events')}>Cancel</button>
                    </div>
                </form>
            </motion.div>
        </AdminLayout>
    );
}
