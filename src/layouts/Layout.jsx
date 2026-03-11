import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Home, Key, FileText, ClipboardList, BookOpen, Users } from 'lucide-react';

const roleLinks = {
    student: [
        { name: 'Dashboard', path: '/student', icon: Home },
        { name: 'Submit Complaint', path: '/student/submit', icon: FileText },
        { name: 'Complaint History', path: '/student/history', icon: ClipboardList },
    ],
    admin: [
        { name: 'Dashboard', path: '/admin', icon: Home },
        { name: 'Assign Complaint', path: '/admin/assign', icon: BookOpen },
        { name: 'Reports', path: '/admin/reports', icon: Users },
    ],
    coordinator: [
        { name: 'Dashboard', path: '/coordinator', icon: Home },
        { name: 'Resolution', path: '/coordinator/resolution', icon: ClipboardList },
    ]
};

export function Layout({ role = 'student' }) {
    const navigate = useNavigate();
    const [profileOpen, setProfileOpen] = useState(false);
    const links = roleLinks[role] || roleLinks.student;

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--background)' }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                backgroundColor: 'var(--secondary)',
                color: 'var(--text-light)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: 'var(--shadow-md)'
            }}>
                <div style={{ padding: '1.5rem', fontWeight: 'bold', fontSize: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    CMS Portal
                </div>

                <nav style={{ flex: 1, padding: '1rem 0' }}>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {links.map((link) => (
                            <li key={link.name}>
                                <NavLink
                                    to={link.path}
                                    end={link.path.split('/').length === 2} // Exact match for base dashboard
                                    style={({ isActive }) => ({
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '0.75rem 1.5rem',
                                        color: isActive ? 'var(--white)' : '#CBD5E1',
                                        backgroundColor: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                                        borderRight: isActive ? '4px solid var(--accent)' : '4px solid transparent',
                                        transition: 'all 0.2s'
                                    })}
                                >
                                    <link.icon size={20} />
                                    <span>{link.name}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            width: '100%',
                            padding: '0.75rem 1rem',
                            color: '#CBD5E1',
                            backgroundColor: 'transparent',
                            border: 'none',
                            textAlign: 'left',
                            borderRadius: 'var(--radius-md)',
                            transition: 'background 0.2s',
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Component */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Top Navbar */}
                <header style={{
                    backgroundColor: 'var(--primary)',
                    color: 'var(--white)',
                    padding: '1rem 2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: 'var(--shadow-sm)',
                    zIndex: 10
                }}>
                    <div>
                        <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>University Complaint System</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}>
                        <span style={{ fontSize: '0.875rem' }}>Role: <span style={{ textTransform: 'capitalize', color: 'var(--accent)' }}>{role}</span></span>
                        <div
                            onClick={() => setProfileOpen(!profileOpen)}
                            style={{
                                width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--accent)', color: 'var(--primary)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', cursor: 'pointer',
                                userSelect: 'none'
                            }}
                        >
                            {role.charAt(0).toUpperCase()}
                        </div>

                        {profileOpen && (
                            <div className="card animate-slide-down" style={{
                                position: 'absolute',
                                top: '50px',
                                right: '0',
                                width: '220px',
                                padding: '1rem',
                                zIndex: 50,
                                color: 'var(--text-dark)'
                            }}>
                                <div style={{ marginBottom: '0.75rem' }}>
                                    <p style={{ fontWeight: 'bold' }}>John Doe</p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--secondary)', textTransform: 'capitalize' }}>{role}</p>
                                    <p style={{ fontSize: '0.75rem', color: '#6B7280' }}>ID: USR-98234</p>
                                </div>
                                <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '0.75rem 0' }} />
                                <button
                                    style={{ width: '100%', textAlign: 'left', padding: '0.5rem', background: 'none', border: 'none', fontSize: '0.875rem', borderRadius: '4px', cursor: 'pointer' }}
                                    onMouseOver={(e) => e.target.style.backgroundColor = '#F3F4F6'}
                                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                                >
                                    Profile Settings
                                </button>
                                <button
                                    onClick={handleLogout}
                                    style={{ width: '100%', textAlign: 'left', padding: '0.5rem', background: 'none', border: 'none', fontSize: '0.875rem', borderRadius: '4px', cursor: 'pointer', color: 'var(--danger)' }}
                                    onMouseOver={(e) => e.target.style.backgroundColor = '#FEE2E2'}
                                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                {/* Page Content */}
                <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
