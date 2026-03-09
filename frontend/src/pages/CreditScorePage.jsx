import React from 'react';
import ScoreCard from '../components/ScoreCard';
import { Navigate, useNavigate } from 'react-router-dom';
import { ShieldAlert, TrendingUp, CheckCircle, Brain } from 'lucide-react';

const CreditScorePage = () => {
  const navigate = useNavigate();
  // Mock Score Data
  const totalScore = 742;
  const financialScore = 80; // Out of 100%
  const psychometricScore = 75; // Out of 100%
  const alternativeScore = 65; // Out of 100%

  return (
    <div className="py-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-h2 font-bold mb-2">Credit Engine Overview</h1>
          <p className="text-muted">Your comprehensive credit evaluation based on multiple data points.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/loan-decision')}>Check Loan Eligibility</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Main Score Hero Card */}
        <div className="lg:col-span-1">
          <ScoreCard score={totalScore} maxScore={1000} title="Alternative Credit Score" riskLevel="Low" />
        </div>

        {/* Score Breakdown Bars */}
        <div className="lg:col-span-2 card">
          <h3 className="card-title mb-6">Score Composition Breakdown</h3>
          
          <div className="space-y-6">
            {/* Financial Data Component */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="flex items-center gap-2 font-medium">
                  <TrendingUp size={18} className="text-primary" />
                  Financial Data Score
                </span>
                <span className="font-bold">{financialScore}/100</span>
              </div>
              <div className="w-full h-3 bg-color-border rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${financialScore}%` }}></div>
              </div>
              <p className="text-xs text-muted mt-2">Based on revenue consistency and transaction volume.</p>
            </div>

            {/* Psychometric Component */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="flex items-center gap-2 font-medium">
                  <Brain size={18} className="text-secondary" />
                  Psychometric Score
                </span>
                <span className="font-bold">{psychometricScore}/100</span>
              </div>
              <div className="w-full h-3 bg-color-border rounded-full overflow-hidden">
                <div className="h-full bg-secondary" style={{ width: `${psychometricScore}%` }}></div>
              </div>
              <p className="text-xs text-muted mt-2">Evaluates business acumen, risk tolerance, and integrity.</p>
            </div>

            {/* Alternative Data Component */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="flex items-center gap-2 font-medium">
                  <ShieldAlert size={18} className="text-[#F59E0B]" />
                  Digital Footprint & Alt Data
                </span>
                <span className="font-bold">{alternativeScore}/100</span>
              </div>
              <div className="w-full h-3 bg-color-border rounded-full overflow-hidden">
                <div className="h-full bg-[#F59E0B]" style={{ width: `${alternativeScore}%` }}></div>
              </div>
              <p className="text-xs text-muted mt-2">Social presence, industry reputation, and e-commerce reviews.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actionable Insights */}
      <div className="card bg-primary-light border-primary-light bg-opacity-30">
        <h3 className="card-title mb-4 text-primary">Key Influencing Factors</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <CheckCircle className="text-success flex-shrink-0 mt-0.5" size={18} />
            <span className="text-sm">Strong operational consistency over the past 5 years contributes positively.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="text-success flex-shrink-0 mt-0.5" size={18} />
            <span className="text-sm">High revenue growth rate (14.7%) in the last 6 months shows scalability.</span>
          </li>
          <li className="flex items-start gap-3 text-muted">
            <div className="w-1.5 h-1.5 rounded-full bg-warning flex-shrink-0 mt-2 mx-1.5" />
            <span className="text-sm">Consider improving your digital footprint to boost the Alternative Data Score.</span>
          </li>
        </ul>
      </div>

    </div>
  );
};

export default CreditScorePage;
