import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages
import PublicPortal from './pages/public/PublicPortal';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import DepartmentPage from './pages/citizen/DepartmentPage';
import CreateComplaint from './pages/citizen/CreateComplaint';
import MyComplaints from './pages/citizen/MyComplaints';
import SupervisorDashboard from './pages/supervisor/SupervisorDashboard';
import OfficerDashboard from './pages/officer/OfficerDashboard';
import SupervisorManagement from './pages/officer/SupervisorManagement';
import MapViewPage from './pages/MapViewPage';

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      
      {/* Top Navigation Navbar */}
      <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex flex-1 relative">
        {/* Left Navigation Sidebar */}
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        {/* Main Content Area */}
        <main className="flex-1 lg:ml-64 pb-12 transition-all">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Navigate to="/portal" replace />} />
            <Route path="/portal" element={<PublicPortal />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/department/:name" element={<DepartmentPage />} />
            <Route path="/map" element={<MapViewPage />} />

            {/* Protected Citizen Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={['Citizen']}>
                  <CitizenDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/create-complaint"
              element={
                <ProtectedRoute allowedRoles={['Citizen', 'Officer', 'Admin']}>
                  <CreateComplaint />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-complaints"
              element={
                <ProtectedRoute allowedRoles={['Citizen']}>
                  <MyComplaints />
                </ProtectedRoute>
              }
            />

            {/* Protected Supervisor Routes */}
            <Route
              path="/supervisor"
              element={
                <ProtectedRoute allowedRoles={['Supervisor']}>
                  <SupervisorDashboard />
                </ProtectedRoute>
              }
            />

            {/* Protected Officer Routes */}
            <Route
              path="/officer"
              element={
                <ProtectedRoute allowedRoles={['Officer', 'Admin']}>
                  <OfficerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/officer/supervisors"
              element={
                <ProtectedRoute allowedRoles={['Officer', 'Admin']}>
                  <SupervisorManagement />
                </ProtectedRoute>
              }
            />

            {/* Fallback Catch-all */}
            <Route path="*" element={<Navigate to="/portal" replace />} />
          </Routes>
        </main>
      </div>

    </div>
  );
};

export default App;
