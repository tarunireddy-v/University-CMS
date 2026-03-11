import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Users, Clock, CheckCircle, BarChart3 } from 'lucide-react';

export function AdminDashboard() {
    const navigate = useNavigate();

    const metrics = [
        { title: 'Total Complaints', value: 128, icon: BarChart3, color: 'var(--primary)' },
        { title: 'Pending Complaints', value: 45, icon: Clock, color: 'var(--warning)' },
        { title: 'Resolved Complaints', value: 83, icon: CheckCircle, color: 'var(--success)' },
        { title: 'Active Coordinators', value: 12, icon: Users, color: 'var(--secondary)' }
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>Admin Dashboard</h2>
                <div className="flex gap-4">
                    <Button onClick={() => navigate('/admin/assign')} variant="outline">Assign Complaints</Button>
                    <Button onClick={() => navigate('/admin/reports')} variant="primary">Generate Reports</Button>
                </div>
            </div>

            {/* Metric Cards */}
            <div className="flex gap-6" style={{ flexWrap: 'wrap' }}>
                {metrics.map((m, i) => (
                    <Card key={i} style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ backgroundColor: `${m.color}20`, padding: '1rem', borderRadius: '50%' }}>
                            <m.icon size={32} color={m.color} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-secondary">{m.title}</p>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>{m.value}</h3>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Quick Actions Array */}
            <Card>
                <h3 className="font-semibold text-primary" style={{ marginBottom: '1rem' }}>Admin Quick Actions</h3>
                <div className="flex gap-4">
                    <Button variant="outline" size="sm" onClick={() => navigate('/admin/complaints')}>View Complaints</Button>
                    <Button variant="outline" size="sm" onClick={() => navigate('/admin/assign')}>Assign Complaint</Button>
                    <Button variant="outline" size="sm" onClick={() => navigate('/admin/reports')}>Reports</Button>
                </div>
            </Card>
        </div>
    );
}
