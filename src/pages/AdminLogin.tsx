import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Shield, Zap, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { loginAdmin } from '../services/authService';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); setLoading(true);
        try {
            const res = await loginAdmin(email, password);
            if (res.data.role !== 'admin') { setError('Access denied. Admin credentials required.'); setLoading(false); return; }
            login(res.data);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed. Check your credentials.');
        } finally { setLoading(false); }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', position: 'relative', background: 'var(--bg-primary)' }}>
            <div className="blob blob-1" /><div className="blob blob-2" />

            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="glass-card" style={{ width: '100%', maxWidth: '420px', padding: '52px 40px', position: 'relative', zIndex: 1 }}>

                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--purple-light)' }}>
                        <Shield size={28} />
                    </div>
                    <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '8px' }}>⚡ EventHub Admin</div>
                    <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '8px' }}>Admin Portal</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>Restricted access - administrators only</p>
                </div>

                {error && (
                    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="alert alert-error">{error}</motion.div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label"><Mail size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />Admin Email</label>
                        <input type="email" className="form-input" placeholder="admin@eventhub.com"
                            value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label className="form-label"><Lock size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />Password</label>
                        <div style={{ position: 'relative' }}>
                            <input type={showPass ? 'text' : 'password'} className="form-input" placeholder="Enter admin password"
                                value={password} onChange={e => setPassword(e.target.value)} required style={{ paddingRight: '44px' }} />
                            <button type="button" onClick={() => setShowPass(!showPass)}
                                style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    <motion.button type="submit" className="btn-primary"
                        style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '0.95rem', marginTop: '8px' }}
                        whileTap={{ scale: 0.98 }} disabled={loading}>
                        {loading ? <span className="spinner" style={{ width: 20, height: 20, margin: 0, borderWidth: 2 }} /> : <><Zap size={16} /> Access Dashboard</>}
                    </motion.button>
                </form>

                <div style={{ marginTop: '28px', padding: '14px', background: 'rgba(124,58,237,0.08)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(124,58,237,0.2)', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    🔒 Secured with JWT authentication
                </div>
            </motion.div>
        </div>
    );
}
