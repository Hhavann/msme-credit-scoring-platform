// Client Request (POST /api/v1/auth/register)
// {
//   "fullName": "Jane Doe",
//   "email": "jane@quantumtech.com",
//   "password": "hashed_password_string",
//   "businessRole": "Founder"
// }

// Backend Response
// {
//   "success": true,
//   "ownerId": "550e8400-e29b-41d4-a716-446655440000",
//   "token": "eyKj... (JWT Session Token)",
//   "message": "Account created successfully."
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    businessRole: "Founder"
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      // In real app: const res = await apiClient.post("/auth/register", formData);
      const mockResponse = {
        success: true,
        ownerId: "550e8400-e29b-41d4-a716-446655440000",
        token: "eyJhbGciOiJIUzI1Ni..."
      };

      localStorage.setItem("token", mockResponse.token);
      localStorage.setItem("ownerId", mockResponse.ownerId);
      navigate("/apply");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Get Started</h2>
          <p>Register your business entity</p>
        </div>
        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Work Email</label>
            <input 
              type="email" 
              placeholder="ceo@business.com" 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Min. 8 characters" 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
            />
          </div>
          <button type="submit" className="auth-btn">Create Business Account</button>
        </form>
      </div>
    </div>
  );
}
