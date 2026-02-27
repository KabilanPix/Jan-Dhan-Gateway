import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';

export default function AdminLogin() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    // Default to /admin if no specific "from" location
    const from = location.state?.from?.pathname || '/admin';

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            sessionStorage.setItem('isAdminAuthenticated', 'true');
            navigate(from, { replace: true });
        } else {
            setError('Invalid Admin Password');
            setPassword('');
        }
    };

    return (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4">
            <div className="glass-card w-full max-w-md p-8">
                <div className="flex flex-col items-center justify-center mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-accent-teal/10 flex items-center justify-center mb-4 border border-accent-teal/20">
                        <Lock size={32} className="text-accent-teal" />
                    </div>
                    <h2 className="text-2xl font-bold text-text-heading">Admin Portal</h2>
                    <p className="text-sm text-text-muted mt-2 text-center">Restricted access. Authentication required.</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="mb-6">
                        <label className="block text-xs text-text-muted uppercase tracking-wider font-semibold mb-2">
                            Admin Password
                        </label>
                        <input
                            type="password"
                            className="input-field w-full text-center tracking-widest text-lg"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError('');
                            }}
                            autoFocus
                        />
                        {error && (
                            <p className="text-accent-red text-xs mt-2 text-center font-semibold animate-pulse">{error}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="btn-primary w-full flex items-center justify-center gap-2 py-3"
                    >
                        Secure Login <ArrowRight size={16} />
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="w-full mt-4 text-xs text-text-muted hover:text-text-heading transition-colors"
                    >
                        Return to Public Portal
                    </button>
                </form>
            </div>
        </div>
    );
}
