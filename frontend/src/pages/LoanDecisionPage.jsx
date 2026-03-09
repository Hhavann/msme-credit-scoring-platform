import React from 'react';
import { CheckCircle, AlertCircle, Calendar, Percent, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const LoanDecisionPage = () => {
  const isApproved = true; // In a real app this would be dynamically set

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-h2 font-bold mb-2">Decision Result</h1>
        <p className="text-muted">Review your credit evaluation and loan eligibility.</p>
      </div>

      <div className={`card overflow-hidden border-2 mb-8 ${isApproved ? 'border-success' : 'border-danger'}`}>
        <div className={`p-8 text-center text-white ${isApproved ? 'bg-success' : 'bg-danger'}`}>
          <div className="flex justify-center mb-4">
            {isApproved ? <CheckCircle size={64} /> : <AlertCircle size={64} />}
          </div>
          <h2 className="text-h1 font-bold mb-2">
            {isApproved ? 'Congratulations! You are Approved.' : 'Application Declined'}
          </h2>
          <p className="opacity-90 max-w-2xl mx-auto">
            {isApproved 
              ? 'Based on your alternative credit score and business metrics, you have been pre-approved for a business loan.' 
              : 'Unfortunately, we are unable to approve your loan application at this time based on your current credit profile.'}
          </p>
        </div>
        
        {isApproved && (
          <div className="p-8 bg-surface">
            <h3 className="text-h4 font-bold mb-6 text-center">Approved Loan Terms</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="card text-center bg-background border-none">
                <div className="flex justify-center mb-2 text-primary">
                  <DollarSign size={28} />
                </div>
                <div className="text-muted mb-1 font-medium">Loan Amount</div>
                <div className="text-h2 font-bold text-text">$25,000</div>
              </div>
              
              <div className="card text-center bg-background border-none">
                <div className="flex justify-center mb-2 text-primary">
                  <Percent size={28} />
                </div>
                <div className="text-muted mb-1 font-medium">Interest Rate</div>
                <div className="text-h2 font-bold text-text">8.5% <span className="text-sm">APR</span></div>
              </div>
              
              <div className="card text-center bg-background border-none">
                <div className="flex justify-center mb-2 text-primary">
                  <Calendar size={28} />
                </div>
                <div className="text-muted mb-1 font-medium">Tenure</div>
                <div className="text-h2 font-bold text-text">24 <span className="text-sm">Months</span></div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn btn-secondary px-8">Decline Offer</button>
              <button className="btn btn-primary px-8">Accept & Continue</button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center">
        <Link to="/dashboard" className="text-primary font-medium hover:underline">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default LoanDecisionPage;
