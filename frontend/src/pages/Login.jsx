// Client Request (POST /api/v1/auth/login)
// {
//   "email": "jane@quantumtech.com",
//   "password": "hashed_password_string"
// }

// Backend Response
// {
//   "success": true,
//   "ownerId": "550e8400-e29b-41d4-a716-446655440000",
//   "token": "eyKj... (JWT Session Token)",
//   "userContext": {
//     "hasActiveApplication": true,
//     "lastApplicationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
//     "currentStep": "TRANSACTION_UPLOAD"
//   }
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    // The JSON we agreed upon
    const loginPayload = { email, password };

    try {
      // In a real app: const res = await apiClient.post("/auth/login", loginPayload);
      // Mocking the successful response:
      const mockResponse = {
        success: true,
        ownerId: "550e8400-e29b-41d4-a716-446655440000",
        token: "eyJhbGciOiJIUzI1Ni...", // JWT Token
        userContext: { currentStep: "APPLY" }
      };

      if (mockResponse.success) {
        // 1. Save Token and OwnerID
        localStorage.setItem("token", mockResponse.token);
        localStorage.setItem("ownerId", mockResponse.ownerId);
        
        // 2. Route based on context
        navigate("/apply");
      }
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Login to manage your business credit</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Business Email</label>
            <input 
              type="email" 
              placeholder="name@company.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="auth-btn">Authorize & Login</button>
        </form>
        <p className="auth-footer">
          New MSME? <span onClick={() => navigate("/register")}>Create an account</span>
        </p>
      </div>
    </div>
  );
}
