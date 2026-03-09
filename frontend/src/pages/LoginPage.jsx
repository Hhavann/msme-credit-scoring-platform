import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TrendingUp, LogIn } from 'lucide-react';
import FormInput from '../components/FormInput';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <TrendingUp size={40} />
          </div>
          <h1 className="text-h2 font-bold mb-2">Welcome Back</h1>
          <p className="text-muted">Sign in to your MSME Credit account</p>
        </div>

        <form onSubmit={handleLogin}>
          <FormInput 
            label="Email Address" 
            id="email" 
            type="email" 
            placeholder="you@company.com" 
            required 
          />
          <FormInput 
            label="Password" 
            id="password" 
            type="password" 
            placeholder="••••••••" 
            required 
          />
          
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
              <input type="checkbox" className="rounded" />
              Remember me
            </label>
            <a href="#" className="text-sm text-primary font-medium hover:underline">Forgot password?</a>
          </div>
          
          <button type="submit" className="btn btn-primary btn-block mb-4">
            <LogIn size={18} />
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary font-medium hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
