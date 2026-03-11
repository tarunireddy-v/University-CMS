import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { getComplaints, saveComplaints, initializeComplaints } from '../utils/storage';

export function ResolutionPage() {
    const [complaints, setComplaints] = useState([]);

    useEffect(() => {
        initializeComplaints();
        const all = getComplaints();
        // Only show complaints that have been assigned
        setComplaints(all.filter(c => c.assignedCoordinator));
    }, []);

    const handleSave = (id, newStatus, newNote) => {
        let allComplaints = getComplaints();
        const updated = allComplaints.map(c =>
            c.id === id ? { ...c, status: newStatus || c.status, resolutionNote: newNote !== undefined ? newNote : c.resolutionNote } : c
        );
        saveComplaints(updated);
        setComplaints(updated.filter(c => c.assignedCoordinator));
    };

    return (
        <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1.5rem' }}>Resolve Complaints</h2>

            <div className="flex flex-col gap-4">
                {complaints.length === 0 && (
                    <Card><p className="text-center" style={{ padding: '2rem' }}>No assigned tasks found.</p></Card>
                )}
                {complaints.map(c => (
                    <Card key={c.id}>
                        <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
                            <div>
                                <h3 className="font-bold text-primary" style={{ fontSize: '1.125rem' }}>{c.id} - {c.category}</h3>
                                <p className="text-sm text-secondary" style={{ marginTop: '0.25rem' }}>{c.description}</p>
                            </div>
                            <Badge status={c.status} />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Update Status</label>
                            <select
                                className="form-input"
                                defaultValue={c.status}
                                onChange={(e) => c.draftStatus = e.target.value}
                                style={{ maxWidth: '200px' }}
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>
                        </div>

                        <div className="form-group" style={{ marginTop: '1rem' }}>
                            <label className="form-label">Resolution Note</label>
                            <textarea
                                className="form-input"
                                rows="3"
                                defaultValue={c.resolutionNote}
                                placeholder="Enter resolution details or technician notes..."
                                onChange={(e) => c.draftNote = e.target.value}
                            />
                        </div>

                        <Button
                            variant="primary"
                            style={{ marginTop: '0.5rem' }}
                            onClick={() => handleSave(c.id, c.draftStatus, c.draftNote)}
                        >
                            Save Update
                        </Button>
                    </Card>
                ))}
            </div>
        </div>
    );
}
