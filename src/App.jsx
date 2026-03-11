import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './layouts/Layout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { StudentDashboard } from './pages/StudentDashboard';
import { SubmitComplaint } from './pages/SubmitComplaint';
import { ComplaintStatus } from './pages/ComplaintStatus';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminComplaints } from './pages/AdminComplaints';
import { AssignComplaint } from './pages/AssignComplaint';
import { ReportsPage } from './pages/ReportsPage';
import { CoordinatorDashboard } from './pages/CoordinatorDashboard';
import { ResolutionPage } from './pages/ResolutionPage';

// Dummy stubs for unwritten pages
const Stub = ({ title }) => <div className="card"><h2>{title}</h2><p>Page content coming soon...</p></div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Student Routes */}
        <Route path="/student" element={<Layout role="student" />}>
          <Route index element={<StudentDashboard />} />
          <Route path="submit" element={<SubmitComplaint />} />
          <Route path="history" element={<ComplaintStatus />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<Layout role="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="complaints" element={<AdminComplaints />} />
          <Route path="assign" element={<AssignComplaint />} />
          <Route path="reports" element={<ReportsPage />} />
        </Route>

        {/* Coordinator Routes */}
        <Route path="/coordinator" element={<Layout role="coordinator" />}>
          <Route index element={<CoordinatorDashboard />} />
          <Route path="resolution" element={<ResolutionPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
