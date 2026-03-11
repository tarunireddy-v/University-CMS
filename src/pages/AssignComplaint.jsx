import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { getComplaints, saveComplaints, initializeComplaints } from '../utils/storage';

export function AssignComplaint() {
    const [complaints, setComplaints] = useState([]);
    const [expandedRow, setExpandedRow] = useState(null);

    useEffect(() => {
        initializeComplaints();
        setComplaints(getComplaints());
    }, []);

    const handleAssign = (id, coordinator) => {
        if (!coordinator) return;
        const allComplaints = getComplaints();
        const updated = allComplaints.map(c =>
            c.id === id ? { ...c, assignedCoordinator: coordinator, status: 'In Progress' } : c
        );
        saveComplaints(updated);
        setComplaints(updated);
    };

    const toggleRow = (id) => {
        if (expandedRow === id) setExpandedRow(null);
        else setExpandedRow(id);
    };

    return (
        <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1.5rem' }}>Assign Complaints</h2>

            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Complaint ID</th>
                            <th>Category</th>
                            <th>Student</th>
                            <th>Description</th>
                            <th>Assign Coordinator</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {complaints.length === 0 && (
                            <tr><td colSpan="6" className="text-center" style={{ padding: '2rem' }}>No complaints found.</td></tr>
                        )}
                        {complaints.map(c => (
                            <React.Fragment key={c.id}>
                                <tr onClick={() => toggleRow(c.id)} style={{ cursor: 'pointer' }}>
                                    <td className="font-semibold">{c.id}</td>
                                    <td>{c.category}</td>
                                    <td>Student</td>
                                    <td><span style={{ display: 'inline-block', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.description}</span></td>
                                    <td onClick={(e) => e.stopPropagation()}>
                                        <select
                                            className="form-input"
                                            style={{ padding: '0.25rem 0.5rem', minWidth: '140px' }}
                                            defaultValue={c.assignedCoordinator || ''}
                                            onChange={(e) => {
                                                c.draftAssign = e.target.value;
                                            }}
                                        >
                                            <option value="">Select Coordinator</option>
                                            <option value="Coordinator A">Coordinator A</option>
                                            <option value="Coordinator B">Coordinator B</option>
                                            <option value="Coordinator C">Coordinator C</option>
                                        </select>
                                    </td>
                                    <td onClick={(e) => e.stopPropagation()}>
                                        <Button
                                            size="sm"
                                            variant={c.assignedCoordinator ? 'outline' : 'primary'}
                                            onClick={() => handleAssign(c.id, c.draftAssign || c.assignedCoordinator)}
                                        >
                                            {c.assignedCoordinator ? 'Reassign' : 'Assign'}
                                        </Button>
                                    </td>
                                </tr>
                                {expandedRow === c.id && (
                                    <tr className="animate-slide-down" style={{ backgroundColor: '#F9FAFB' }}>
                                        <td colSpan="6" style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #E5E7EB' }}>
                                            <div className="flex flex-col gap-2">
                                                <p><strong className="text-secondary">Description:</strong> {c.description}</p>
                                                <p><strong className="text-secondary">Date Submitted:</strong> {c.date}</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
