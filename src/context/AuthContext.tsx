import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminUser { _id: string; name: string; email: string; role: string; token: string; }
interface AuthContextType { admin: AdminUser | null; login: (u: AdminUser) => void; logout: () => void; isLoading: boolean; }

const AuthContext = createContext<AuthContextType>({ admin: null, login: () => { }, logout: () => { }, isLoading: true });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [admin, setAdmin] = useState<AdminUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem('admin');
        if (stored) setAdmin(JSON.parse(stored));
        setIsLoading(false);
    }, []);

    const login = (u: AdminUser) => { setAdmin(u); localStorage.setItem('admin', JSON.stringify(u)); };
    const logout = () => { setAdmin(null); localStorage.removeItem('admin'); };

    return <AuthContext.Provider value={{ admin, login, logout, isLoading }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
