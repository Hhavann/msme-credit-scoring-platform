import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { getApplicationResult } from "../api/applicationService";
import { getApplicationId } from "../utils/applicationStorage";
import "./loanResult.css";

export default function LoanResult() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      const id = getApplicationId();
      const res = await getApplicationResult(id);
      setResult(res);
    };
    fetchResult();
  }, []);

  useEffect(() => {
    if (result) {
      gsap.from(".result-card", { scale: 0.95, opacity: 0, duration: 1, ease: "back.out(1.7)" });
      gsap.from(".data-point", { opacity: 0, y: 15, stagger: 0.1, delay: 0.6 });
    }
  }, [result]);

  if (!result) return <div className="loading-state">Generating Official Offer...</div>;

  const { decision } = result;
  const { loanTerms } = decision;
  const isApproved = decision.status === "APPROVED";

  // Calculation for Monthly Payment (EMI)
  const monthlyRate = (loanTerms.interestRate / 12) / 100;
  const emi = isApproved 
    ? (loanTerms.offeredAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTerms.tenureMonths)) / (Math.pow(1 + monthlyRate, loanTerms.tenureMonths) - 1)
    : 0;

  return (
    <div className="result-page">
      <div className="watermark">LOAN CONFIDENTIAL</div>
      
      <div className="result-card">
        {/* Trust Header */}
        <div className="card-header">
          <div className="bank-logo">Kredit<span>Karo</span></div>
          <div className="doc-type">OFFICIAL LOAN DETERMINATION</div>
        </div>

        <div className={`status-banner ${isApproved ? "approved" : "declined"}`}>
          {isApproved ? "APPLICATION CONDITIONALLY APPROVED" : "APPLICATION DECLINED"}
        </div>

        <div className="result-body">
          <div className="main-offer-section">
            <span className="label">Maximum Credit Limit Offered</span>
            <h1 className="amount-display">₹{loanTerms.offeredAmount.toLocaleString('en-IN')}</h1>
            <p className="grade-text">Assessed Risk Grade: <strong>{decision.grade}</strong></p>
          </div>

          <div className="terms-grid">
            <div className="data-point">
              <span>Interest Rate</span>
              <b>{loanTerms.interestRate}% <small>Fixed</small></b>
            </div>
            <div className="data-point">
              <span>Tenure</span>
              <b>{loanTerms.tenureMonths} Months</b>
            </div>
            <div className="data-point highlight">
              <span>Monthly Installment</span>
              <b>₹{Math.round(emi).toLocaleString('en-IN')}</b>
            </div>
            <div className="data-point">
              <span>Next Payment</span>
              <b>{new Date(loanTerms.repaymentStart).toLocaleDateString('en-IN', {month: 'short', day: 'numeric'})}</b>
            </div>
          </div>

          <div className="info-box">
            <p>ℹ This offer is based on your combined MSME Financials and Psychometric character score of <strong>{result.score.total}</strong>. Terms are valid for 7 business days.</p>
          </div>
        </div>

        <div className="actions">
          <button className="btn-accept">Accept and proceed</button>
          <button className="btn-download" onClick={() => window.print()}>Download PDF Copy</button>
          <button className="btn-link" onClick={() => navigate("/dashboard")}>Return to Dashboard</button>
        </div>
        
        <div className="footer-seal">
          <div className="seal">Terms and Conditions apply</div>
          <p>Verified on {new Date().toLocaleString()}</p>
        </div>
      </div>  
    </div>
  );
}