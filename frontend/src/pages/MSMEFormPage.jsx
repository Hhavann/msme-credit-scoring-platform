import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { Check, ChevronRight, ChevronLeft } from 'lucide-react';

const MSMEFormPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const nextStep = () => { if (step < totalSteps) setStep(step + 1); };
  const prevStep = () => { if (step > 1) setStep(step - 1); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === totalSteps) {
      navigate('/psychometric');
    } else {
      nextStep();
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-h2 font-bold mb-2">Business Application</h1>
        <p className="text-muted">Tell us about your business to get a personalized credit offer.</p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 -mt-[1px] w-full h-[2px] bg-color-border -z-10"></div>
        <div 
          className="absolute left-0 top-1/2 -mt-[1px] h-[2px] bg-primary -z-10 transition-all duration-300"
          style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
        ></div>
        
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors ${
              step >= s ? 'bg-primary text-surface' : 'bg-surface border-2 border-color-border text-muted'
            }`}>
              {step > s ? <Check size={20} /> : s}
            </div>
            <span className={`text-xs font-medium ${step >= s ? 'text-primary' : 'text-muted'}`}>
              {s === 1 ? 'Basic Info' : s === 2 ? 'Operations' : 'Financials'}
            </span>
          </div>
        ))}
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-h4 font-semibold mb-6">Basic Information</h3>
              <FormInput label="Business Name" id="bizName" placeholder="Acme Corp" required />
              <FormInput 
                label="Industry" 
                id="industry" 
                type="select" 
                required 
                options={[
                  { value: 'retail', label: 'Retail & E-commerce' },
                  { value: 'manufacturing', label: 'Manufacturing' },
                  { value: 'services', label: 'Professional Services' },
                  { value: 'tech', label: 'Technology & Software' },
                ]}
              />
              <FormInput label="Registration Number (Optional)" id="regNumber" placeholder="XX-1234567" />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-h4 font-semibold mb-6">Operational Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <FormInput label="Years in Operation" id="years" type="number" min="0" placeholder="5" required />
                <FormInput label="Number of Employees" id="employees" type="number" min="1" placeholder="10" required />
              </div>
              <FormInput label="Business Address" id="address" placeholder="123 Main St, City" required />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-h4 font-semibold mb-6">Financial Metrics</h3>
              <FormInput label="Monthly Revenue (USD)" id="revenue" type="number" min="0" placeholder="10000" required />
              <FormInput label="Average Monthly Transaction Volume" id="transVolume" type="number" min="0" placeholder="500" required />
              <FormInput label="Average Transaction Value (USD)" id="avgTransVal" type="number" min="0" placeholder="20" required />
            </div>
          )}

          <div className="flex items-center justify-between mt-8 pt-4 border-t border-color-border">
            <button 
              type="button" 
              onClick={prevStep} 
              disabled={step === 1}
              className="btn btn-secondary"
            >
              <ChevronLeft size={18} /> Back
            </button>
            
            <button type="submit" className="btn btn-primary">
              {step === totalSteps ? 'Complete Application' : 'Next'}
              {step !== totalSteps && <ChevronRight size={18} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MSMEFormPage;
