import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import MSMEForm from "../pages/MSMEForm";
import PsychometricTest from "../pages/PsychometricTest";
import TransactionsDashboard from "../pages/TransactionsDashboard";
import CreditScoreDashboard from "../pages/CreditScoreDashboard";
import LoanResult from "../pages/LoanResult";
import AdminPanel from "../pages/AdminPanel";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/apply" element={<MSMEForm />} />
        <Route path="/psychometric" element={<PsychometricTest />} />
        <Route path="/transactions" element={<TransactionsDashboard />} />
        <Route path="/dashboard" element={<CreditScoreDashboard />} />
        <Route path="/result" element={<LoanResult />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;