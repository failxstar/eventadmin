import Sidebar from './components/layout/Sidebar';
import { Bell, Search } from 'lucide-react';
import { useAuth } from './context/AuthContext';

interface Props { children: React.ReactNode; title: string; subtitle?: string; }

export default function AdminLayout({ children, title, subtitle }: Props) {
    const { admin } = useAuth();

    return (
        <div className="admin-layout" style={{ position: 'relative' }}>
            <div className="blob blob-1" /><div className="blob blob-2" />
            <Sidebar />
            <div className="admin-main">
                <header className="admin-topbar">
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <h1 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{title}</h1>
                        </div>
                        {subtitle && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1px' }}>{subtitle}</p>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}><Search size={18} /></button>
                        <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}><Bell size={18} /></button>
                        <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700 }}>
                            {admin?.name?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>
                <main className="admin-content" style={{ position: 'relative', zIndex: 1 }}>
                    {children}
                </main>
            </div>
        </div>
    );
}
