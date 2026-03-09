import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

// Pages
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import DashboardPage from '../pages/DashboardPage';
import MSMEFormPage from '../pages/MSMEFormPage';
import PsychometricTestPage from '../pages/PsychometricTestPage';
import CreditScorePage from '../pages/CreditScorePage';
import LoanDecisionPage from '../pages/LoanDecisionPage';
import AdminPage from '../pages/AdminPage';

const MainLayout = () => {
  return (
    <div className="flex-col w-full min-h-screen bg-background text-text font-sans flex">
      <Navbar />
      <div className="flex flex-1 overflow-hidden" style={{ minHeight: 'calc(100vh - 73px)' }}>
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto w-full">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/msme-form" element={<MSMEFormPage />} />
          <Route path="/psychometric" element={<PsychometricTestPage />} />
          <Route path="/credit-score" element={<CreditScorePage />} />
          <Route path="/loan-decision" element={<LoanDecisionPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;