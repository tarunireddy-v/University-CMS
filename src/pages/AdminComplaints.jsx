import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { getComplaints, initializeComplaints } from '../utils/storage';

export function AdminComplaints() {
    const [complaints, setComplaints] = useState([]);
    const [expandedRow, setExpandedRow] = useState(null);

    useEffect(() => {
        initializeComplaints();
        setComplaints(getComplaints());
    }, []);

    const toggleRow = (id) => {
        if (expandedRow === id) setExpandedRow(null);
        else setExpandedRow(id);
    };

    return (
        <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1.5rem' }}>All System Complaints</h2>

            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Complaint ID</th>
                            <th>Category</th>
                            <th>Student</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Assigned Coordinator</th>
                        </tr>
                    </thead>
                    <tbody>
                        {complaints.length === 0 && (
                            <tr><td colSpan="6" className="text-center" style={{ padding: '2rem' }}>No complaints found.</td></tr>
                        )}
                        {complaints.map(complaint => (
                            <React.Fragment key={complaint.id}>
                                <tr onClick={() => toggleRow(complaint.id)} style={{ cursor: 'pointer' }}>
                                    <td className="font-semibold">{complaint.id}</td>
                                    <td>{complaint.category}</td>
                                    <td>Student</td>
                                    <td>{complaint.date}</td>
                                    <td><Badge status={complaint.status} /></td>
                                    <td>{complaint.assignedCoordinator || 'Unassigned'}</td>
                                </tr>
                                {expandedRow === complaint.id && (
                                    <tr className="animate-slide-down" style={{ backgroundColor: '#F9FAFB' }}>
                                        <td colSpan="6" style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #E5E7EB' }}>
                                            <div className="flex flex-col gap-2">
                                                <p><strong className="text-secondary">Description:</strong> {complaint.description}</p>
                                                {complaint.resolutionNote && (
                                                    <p><strong className="text-success">Resolution Note:</strong> {complaint.resolutionNote}</p>
                                                )}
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
