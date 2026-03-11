import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { PlusCircle, Clock, CheckCircle } from 'lucide-react';

export function StudentDashboard() {
    const navigate = useNavigate();

    const metrics = [
        { title: 'My Complaints', value: 5, icon: PlusCircle, color: 'var(--primary)' },
        { title: 'Pending Complaints', value: 2, icon: Clock, color: 'var(--warning)' },
        { title: 'Resolved Complaints', value: 3, icon: CheckCircle, color: 'var(--success)' }
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>Student Dashboard</h2>
                <div className="flex gap-4">
                    <Button onClick={() => navigate('/student/history')} variant="outline">View Status</Button>
                    <Button onClick={() => navigate('/student/submit')} variant="primary">Submit Complaint</Button>
                </div>
            </div>

            {/* Metric Cards */}
            <div className="flex gap-6" style={{ flexWrap: 'wrap' }}>
                {metrics.map((m, i) => (
                    <Card key={i} style={{ flex: '1 1 250px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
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

            {/* Recent Activity (Placeholder) */}
            <Card>
                <h3 className="font-semibold text-primary" style={{ marginBottom: '1rem' }}>Recent Activity</h3>
                <p className="text-sm">No recent activity found. Submitted complaints will appear here.</p>
            </Card>
        </div>
    );
}
