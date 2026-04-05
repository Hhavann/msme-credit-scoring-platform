import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/applicationService";
import { saveOwnerId, saveToken } from "../utils/applicationStorage";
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
      const response = await registerUser(formData);
      saveToken(response.token);
      saveOwnerId(response.ownerId);
      navigate("/apply");
    } catch (err) {
      console.error("Registration failed", err);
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
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
            />
          </div>
          <div className="input-group">
            <label>Work Email</label>
            <input
              type="email"
              placeholder="ceo@business.com"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Min. 8 characters"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="auth-btn">Create Business Account</button>
        </form>
      </div>
    </div>
  );
}
