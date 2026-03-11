import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { CheckCircle, Shield, Clock } from 'lucide-react';

export function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col full-min-height">
            {/* Header */}
            <header className="flex justify-between items-center" style={{ padding: '1.5rem 2rem', backgroundColor: 'var(--primary)', color: 'var(--white)' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>University CMS</h1>
                <Button onClick={() => navigate('/login')} variant="accent">Login to Portal</Button>
            </header>

            {/* Hero Section */}
            <main className="flex-col items-center justify-center flex" style={{ flex: 1, backgroundColor: 'var(--background)', color: 'var(--white)', textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--primary)', lineHeight: 1.1 }}>
                        Streamlined Complaint Management for Our Campus
                    </h2>
                    <p style={{ fontSize: '1.25rem', marginBottom: '3rem', color: 'var(--text-dark)', opacity: 0.8 }}>
                        A unified, transparent, and prompt resolution system designed for students, faculty, and coordinators to maintain excellence in our university environment.
                    </p>
                    <Button onClick={() => navigate('/login')} variant="primary" size="lg" style={{ fontSize: '1.125rem', padding: '0.75rem 2rem' }}>
                        Get Started
                    </Button>
                </div>

                {/* Features Row */}
                <div className="flex justify-center gap-6" style={{ marginTop: '5rem', flexWrap: 'wrap' }}>
                    {[
                        { icon: Clock, title: 'Fast Resolution', desc: 'Complaints are routed instantly to the right personnel.' },
                        { icon: Shield, title: 'Secure & Private', desc: 'Your concerns are handled with strict confidentiality.' },
                        { icon: CheckCircle, title: 'Track Status', desc: 'Real-time updates on your complaint progress.' }
                    ].map((f, i) => (
                        <div key={i} style={{
                            backgroundColor: 'var(--white)',
                            color: 'var(--text-dark)',
                            padding: '2rem',
                            borderRadius: 'var(--radius-lg)',
                            width: '260px',
                            boxShadow: 'var(--shadow-md)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center'
                        }}>
                            <f.icon size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--secondary)' }}>{f.title}</h3>
                            <p style={{ fontSize: '0.875rem', color: '#4B5563' }}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </main>

            {/* Footer */}
            <footer style={{ backgroundColor: 'var(--secondary)', color: 'var(--white)', textAlign: 'center', padding: '1.5rem', fontSize: '0.875rem' }}>
                <p>&copy; {new Date().getFullYear()} University Administration. All rights reserved.</p>
                <p style={{ opacity: 0.7, marginTop: '0.25rem' }}>Committed to an accountable campus community.</p>
            </footer>
        </div>
    );
}
