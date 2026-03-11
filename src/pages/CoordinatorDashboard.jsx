import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Clock, CheckCircle, Briefcase } from 'lucide-react';
import { getComplaints, initializeComplaints } from '../utils/storage';

export function CoordinatorDashboard() {
    const navigate = useNavigate();
    const [metrics, setMetrics] = useState([
        { title: 'Assigned Complaints', value: 0, icon: Briefcase, color: 'var(--primary)' },
        { title: 'In Progress', value: 0, icon: Clock, color: 'var(--warning)' },
        { title: 'Resolved', value: 0, icon: CheckCircle, color: 'var(--success)' }
    ]);
    const [pendingCount, setPendingCount] = useState(0);

    useEffect(() => {
        initializeComplaints();
        const all = getComplaints().filter(c => c.assignedCoordinator);
        const assignedCount = all.length;
        const inProgressCount = all.filter(c => c.status === 'In Progress').length;
        const resolvedCount = all.filter(c => c.status === 'Resolved').length;

        setMetrics([
            { title: 'Assigned Complaints', value: assignedCount, icon: Briefcase, color: 'var(--primary)' },
            { title: 'In Progress', value: inProgressCount, icon: Clock, color: 'var(--warning)' },
            { title: 'Resolved', value: resolvedCount, icon: CheckCircle, color: 'var(--success)' }
        ]);
        setPendingCount(assignedCount - (inProgressCount + resolvedCount)); // essentially "Pending" ones assigned
    }, []);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>Coordinator Dashboard</h2>
                <Button onClick={() => navigate('/coordinator/resolution')} variant="primary">Resolve Complaints</Button>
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

            <Card>
                <h3 className="font-semibold text-primary" style={{ marginBottom: '1rem' }}>Your Next Tasks</h3>
                <p className="text-sm opacity-80">You have {pendingCount} complaints pending action. Navigate to the resolution page to update their statuses.</p>
                <Button size="sm" onClick={() => navigate('/coordinator/resolution')} style={{ marginTop: '1rem' }}>View Tasks</Button>
            </Card>
        </div>
    );
}
