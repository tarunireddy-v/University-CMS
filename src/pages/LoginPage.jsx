import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export function LoginPage() {
    const navigate = useNavigate();
    const [role, setRole] = useState('student');

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate login by navigating to the selected role's dashboard
        if (role === 'student') navigate('/student');
        if (role === 'admin') navigate('/admin');
        if (role === 'coordinator') navigate('/coordinator');
    };

    return (
        <div className="flex flex-col full-min-height" style={{ backgroundColor: 'var(--background)' }}>
            {/* Header */}
            <header className="flex items-center" style={{ padding: '1.5rem 2rem', backgroundColor: 'var(--primary)', color: 'var(--white)' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => navigate('/')}>
                    University CMS
                </h1>
            </header>

            {/* Main Form Center */}
            <main className="flex items-center justify-center" style={{ flex: 1, padding: '2rem' }}>
                <Card style={{ width: '100%', maxWidth: '420px', padding: '2.5rem' }}>
                    <div className="text-center" style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>Welcome Back</h2>
                        <p className="text-sm">Sign in to your CMS account</p>
                    </div>

                    <form onSubmit={handleLogin}>
                        <Input
                            label="Email or Username"
                            id="email"
                            type="text"
                            placeholder="Enter your email"
                            required
                        />

                        <Input
                            label="Password"
                            id="password"
                            type="password"
                            placeholder="Enter password"
                            required
                        />

                        <div className="form-group">
                            <label htmlFor="role" className="form-label">Select Role</label>
                            <select
                                id="role"
                                className="form-input"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                style={{ appearance: 'auto' }}
                            >
                                <option value="student">Student</option>
                                <option value="admin">Admin</option>
                                <option value="coordinator">Coordinator</option>
                            </select>
                        </div>

                        <Button type="submit" variant="primary" className="w-full" style={{ marginTop: '1rem' }}>
                            Login
                        </Button>
                    </form>

                    <div className="text-center" style={{ marginTop: '1.5rem' }}>
                        <button className="text-sm text-primary" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                            Forgot Password?
                        </button>
                    </div>
                </Card>
            </main>
        </div>
    );
}
