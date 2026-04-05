import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/applicationService";
import { saveApplicationId, saveOwnerId, saveToken } from "../utils/applicationStorage";
import "./auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser({ email, password });

      if (response.success) {
        saveToken(response.token);
        saveOwnerId(response.ownerId);

        if (response.userContext?.lastApplicationId) {
          saveApplicationId(response.userContext.lastApplicationId);
        }

        navigate(response.userContext?.hasActiveApplication ? "/dashboard" : "/apply");
      }
    } catch (err) {
      console.error("Login failed", err);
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
              placeholder="Password"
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
