import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Badge } from '../components/Badge';
import { getComplaints, saveComplaints } from '../utils/storage';

export function SubmitComplaint() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        category: 'maintenance',
        department: '',
        description: '',
        priority: 'low',
        image: null
    });
    const [successId, setSuccessId] = useState('');

    const handleReset = () => {
        setFormData({
            category: 'maintenance',
            department: '',
            description: '',
            priority: 'low',
            image: null
        });
        setSuccessId('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const nextNum = Math.floor(Math.random() * 900) + 100;
        const cid = `CMP${nextNum}`;
        const newComplaint = {
            id: cid,
            category: formData.category,
            description: formData.description,
            status: 'Pending',
            assignedCoordinator: null,
            resolutionNote: '',
            date: new Date().toISOString().split('T')[0]
        };
        const existing = getComplaints();
        saveComplaints([...existing, newComplaint]);
        setSuccessId(cid);
        setTimeout(() => {
            navigate('/student/history');
        }, 1500);
    };

    if (successId) {
        return (
            <Card className="text-center" style={{ maxWidth: '600px', margin: '2rem auto', padding: '3rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--success)', marginBottom: '1rem' }}>Complaint Submitted Successfully!</h2>
                <p style={{ marginBottom: '1rem' }}>Your complaint has been recorded.</p>
                <p style={{ fontSize: '1.25rem', fontWeight: 'bold', padding: '1rem', backgroundColor: '#F3F4F6', borderRadius: 'var(--radius-md)', display: 'inline-block' }}>
                    ID: {successId}
                </p>
                <div className="flex justify-center gap-4" style={{ marginTop: '2rem' }}>
                    <Button onClick={() => navigate('/student/history')} variant="primary">View Status</Button>
                    <Button onClick={handleReset} variant="outline">Submit Another</Button>
                </div>
            </Card>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1.5rem' }}>Submit a Complaint</h2>

            <Card>
                <form onSubmit={handleSubmit}>
                    <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
                        <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                            <label htmlFor="category" className="form-label">Category</label>
                            <select
                                id="category" className="form-input" required
                                value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="maintenance">Maintenance</option>
                                <option value="academic">Academic</option>
                                <option value="administrative">Administrative</option>
                                <option value="disciplinary">Disciplinary</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                            <label htmlFor="department" className="form-label">Department / Block</label>
                            <Input
                                id="department"
                                placeholder="e.g. Computer Science Bldg"
                                required
                                value={formData.department}
                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginTop: '1rem' }}>
                        <label htmlFor="priority" className="form-label">Priority</label>
                        <select
                            id="priority" className="form-input"
                            value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div className="form-group" style={{ marginTop: '1rem' }}>
                        <label htmlFor="description" className="form-label">Description</label>
                        <textarea
                            id="description"
                            className="form-input"
                            rows="5"
                            placeholder="Provide detailed description of the issue..."
                            required
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="form-group" style={{ marginTop: '1rem' }}>
                        <label htmlFor="image" className="form-label">Upload Image (optional)</label>
                        <input
                            type="file"
                            id="image"
                            className="form-input"
                            accept="image/*"
                            style={{ padding: '0.4rem' }}
                        />
                    </div>

                    <div className="flex gap-4 justify-end" style={{ marginTop: '2rem' }}>
                        <Button type="button" onClick={handleReset} variant="outline">Reset</Button>
                        <Button type="submit" variant="primary">Submit Complaint</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
