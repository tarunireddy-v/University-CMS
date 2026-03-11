import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { getComplaints, initializeComplaints } from '../utils/storage';
import { Download, RefreshCw } from 'lucide-react';

export function ReportsPage() {
    const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
    const [pieData, setPieData] = useState([]);
    const [barData, setBarData] = useState([]);

    const CATEGORY_COLORS = {
        'Academic': '#4A4E69',
        'Administrative': '#F59E0B',
        'Maintenance': '#22223B',
        'Disciplinary': '#EF4444'
    };

    const loadData = () => {
        initializeComplaints();
        const complaints = getComplaints();

        let p = 0, ip = 0, r = 0;
        const monthsOrder = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthCounts = Object.fromEntries(monthsOrder.map(m => [m, 0]));

        const categoryMap = {
            'Academic': 0,
            'Administrative': 0,
            'Maintenance': 0,
            'Disciplinary': 0
        };

        complaints.forEach(c => {
            if (c.status === 'Pending') p++;
            else if (c.status === 'In Progress') ip++;
            else if (c.status === 'Resolved') r++;

            // Handle Category
            const cat = c.category.charAt(0).toUpperCase() + c.category.slice(1).toLowerCase();
            if (categoryMap[cat] !== undefined) {
                categoryMap[cat]++;
            } else {
                categoryMap[cat] = (categoryMap[cat] || 0) + 1;
            }

            // Month grouping
            if (c.date) {
                const dateObj = new Date(c.date);
                if (!isNaN(dateObj)) {
                    const month = dateObj.toLocaleString('default', { month: 'short' });
                    monthCounts[month] = (monthCounts[month] || 0) + 1;
                }
            }
        });

        setStats({ total: complaints.length, pending: p, inProgress: ip, resolved: r });

        const generatedPieData = Object.keys(categoryMap)
            .map(cat => ({ name: cat, value: categoryMap[cat] }));

        setPieData(generatedPieData);

        const generatedBarData = Object.keys(monthCounts).map(m => ({
            name: m,
            Complaints: monthCounts[m]
        })).sort((a, b) => monthsOrder.indexOf(a.name) - monthsOrder.indexOf(b.name));

        setBarData(generatedBarData);
    };

    useEffect(() => {
        loadData();
    }, []);

    const downloadCSV = () => {
        const complaints = getComplaints();
        const headers = ['Complaint ID', 'Category', 'Status', 'Assigned Coordinator', 'Submission Date', 'Resolution Note'];
        const rows = complaints.map(c => [
            c.id, c.category, c.status, c.assignedCoordinator || 'Unassigned', c.date, (c.resolutionNote || '').replace(/"/g, '""')
        ].map(val => `"${val}"`).join(','));
        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);

        const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '_');
        link.setAttribute("download", `CMS_Report_${dateStr}.csv`);

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div>
            <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', margin: 0 }}>System Reports</h2>
                <div className="flex gap-4">
                    <Button variant="outline" onClick={loadData} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <RefreshCw size={16} /> Refresh
                    </Button>
                    <Button variant="primary" onClick={downloadCSV} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#22223B', borderRadius: '8px' }}>
                        <Download size={16} /> Download Report
                    </Button>
                </div>
            </div>

            <div className="flex gap-4 mb-6" style={{ marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                <Card style={{ flex: '1 1 150px' }}>
                    <p className="text-sm font-semibold text-secondary">Total Complaints</p>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stats.total}</h3>
                </Card>
                <Card style={{ flex: '1 1 150px' }}>
                    <p className="text-sm font-semibold text-danger">Pending Complaints</p>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stats.pending}</h3>
                </Card>
                <Card style={{ flex: '1 1 150px' }}>
                    <p className="text-sm font-semibold text-warning">In Progress Complaints</p>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stats.inProgress}</h3>
                </Card>
                <Card style={{ flex: '1 1 150px' }}>
                    <p className="text-sm font-semibold text-success">Resolved Complaints</p>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stats.resolved}</h3>
                </Card>
            </div>

            <div className="flex gap-6" style={{ flexWrap: 'wrap' }}>
                <Card style={{ flex: '1 1 500px' }}>
                    <h3 className="font-semibold text-secondary" style={{ marginBottom: '1.5rem' }}>Complaints Over Time</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={barData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" style={{ fontSize: '0.875rem' }} />
                                <YAxis style={{ fontSize: '0.875rem' }} />
                                <Tooltip cursor={{ fill: 'transparent' }} />
                                <Bar dataKey="Complaints" fill="#22223B" radius={[4, 4, 0, 0]} isAnimationActive={true} barSize={40} minPointSize={3} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card style={{ flex: '1 1 300px' }}>
                    <h3 className="font-semibold text-secondary" style={{ marginBottom: '1.5rem' }}>Complaints by Category</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    isAnimationActive={true}
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || '#9ca3af'} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend wrapperStyle={{ fontSize: '0.875rem' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    );
}
