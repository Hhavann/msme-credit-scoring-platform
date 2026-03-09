import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import FormInput from '../components/FormInput';

const SignupPage = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/msme-form');
  };

  return (
    <div className="auth-layout py-12">
      <div className="auth-card" style={{ maxWidth: '500px' }}>
        <div className="auth-header">
          <div className="auth-logo">
            <TrendingUp size={40} />
          </div>
          <h1 className="text-h2 font-bold mb-2">Create Account</h1>
          <p className="text-muted">Start your MSME loan application journey</p>
        </div>

        <form onSubmit={handleSignup}>
          <div className="grid grid-cols-2 gap-4">
            <FormInput label="First Name" id="firstName" placeholder="John" required />
            <FormInput label="Last Name" id="lastName" placeholder="Doe" required />
          </div>
          
          <FormInput label="Email Address" id="email" type="email" placeholder="john@company.com" required />
          
          <FormInput 
            label="Business Type" 
            id="businessType" 
            type="select" 
            required 
            options={[
              { value: 'sole', label: 'Sole Proprietorship' },
              { value: 'partnership', label: 'Partnership' },
              { value: 'llc', label: 'LLC / Private Limited' },
              { value: 'retail', label: 'Retailer / Merchant' },
            ]}
          />

          <FormInput label="Password" id="password" type="password" placeholder="••••••••" required />
          <FormInput label="Confirm Password" id="confirmPassword" type="password" placeholder="••••••••" required />
          
          <button type="submit" className="btn btn-primary btn-block mb-4 mt-6">
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
