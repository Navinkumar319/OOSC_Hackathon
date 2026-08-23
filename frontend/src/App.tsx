import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';

// Layouts
import AppLayout from './components/layout/AppLayout';
import AdminLayout from './components/layout/AdminLayout';
import AdminRoute from './components/layout/AdminRoute';

// Public Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

// Private Pages
import Dashboard from './pages/Dashboard';
import AiWorkspace from './pages/AiWorkspace';
import Communities from './pages/Communities';
import Farmer from './pages/Farmer';
import Fisherman from './pages/Fisherman';
import Artisan from './pages/Artisan';
import Vendor from './pages/Vendor';
import Education from './pages/Education';
import AccessibilityWorkspace from './pages/Accessibility';
import Climate from './pages/Climate';
import Services from './pages/Services';
import Impact from './pages/Impact';
import Profile from './pages/Profile';
import Weather from './pages/Weather';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminCommunities from './pages/AdminCommunities';
import AdminAiMonitoring from './pages/AdminAiMonitoring';
import AdminSchemes from './pages/AdminSchemes';
import AdminSchemeForm from './pages/AdminSchemeForm';
import AdminImpact from './pages/AdminImpact';
import AdminSystem from './pages/AdminSystem';
import AdminSettings from './pages/AdminSettings';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Private Workspace Routes */}
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/ai" element={<AiWorkspace />} />
              <Route path="/communities" element={<Communities />} />
              <Route path="/farmer" element={<Farmer />} />
              <Route path="/fisherman" element={<Fisherman />} />
              <Route path="/artisan" element={<Artisan />} />
              <Route path="/vendor" element={<Vendor />} />
              <Route path="/education" element={<Education />} />
              <Route path="/accessibility" element={<AccessibilityWorkspace />} />
              <Route path="/climate" element={<Climate />} />
              <Route path="/services" element={<Services />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/weather" element={<Weather />} />
            </Route>

            <Route element={<AdminRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/communities" element={<AdminCommunities />} />
                <Route path="/admin/ai-monitoring" element={<AdminAiMonitoring />} />
                <Route path="/admin/schemes" element={<AdminSchemes />} />
                <Route path="/admin/schemes/new" element={<AdminSchemeForm />} />
                <Route path="/admin/schemes/edit/:id" element={<AdminSchemeForm />} />
                <Route path="/admin/impact" element={<AdminImpact />} />
                <Route path="/admin/system" element={<AdminSystem />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
              </Route>
            </Route>

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
