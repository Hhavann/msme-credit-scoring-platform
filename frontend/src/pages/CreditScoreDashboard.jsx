import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { getApplicationResult } from "../api/applicationService";
import { getApplicationId } from "../utils/applicationStorage";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis
} from "recharts";
import "./creditScore.css";

export default function CreditScoreDashboard() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const id = getApplicationId();
      try {
        const res = await getApplicationResult(id);
        setData(res);
      } catch (err) {
        console.error("Error fetching credit result:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (data) {
      gsap.from(".score-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });
    }
  }, [data]);

  if (!data) return <div className="loading-screen">Analyzing your credit profile...</div>;

  const breakdownData = [
    { name: "Financials", value: data.score.breakdown.financials },
    { name: "Psychometric", value: data.score.breakdown.psychometric },
    { name: "Alternative", value: data.score.breakdown.alternativeData }
  ];

  const cashFlowData = data.visuals.cashFlowChart;
  const PIE_COLORS = ["#0D226B", "#FDBE34", "#94a3b8"];

  return (
    <div className="score-page" ref={containerRef}>
      <header className="score-header">
        <h1>Credit Analysis</h1>
        <p>Application ID: {data.applicationId}</p>
      </header>

      <div className="score-grid">
        {/* Main Score Card */}
        <div className="score-card main-score">
          <h3>Total Credit Score</h3>
          <div className="score-number">
            {data.score.total} <span className="score-max">/ {data.score.maxPossible}</span>
          </div>
          <div className="score-status-badge">Healthy</div>
        </div>

        {/* Breakdown Chart */}
        <div className="score-card">
          <h3>Score Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={breakdownData}
                dataKey="value"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
              >
                {breakdownData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Cash Flow Chart */}
        <div className="score-card">
          <h3>Cash Flow Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={cashFlowData}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip cursor={{fill: '#f8fafc'}} />
              <Bar dataKey="val" fill="#0D226B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Decision Card */}
        <div className="score-card decision">
          <h3>Loan Decision</h3>
          <div className="decision-info">
            <p>Status: <b className="status-approved">{data.decision.status}</b></p>
            <p>Risk Grade: <b>{data.decision.grade}</b></p>
            <hr />
            <div className="loan-terms">
              <p>Offer: <b>₹{data.decision.loanTerms.offeredAmount.toLocaleString()}</b></p>
              <p>Interest: <b>{data.decision.loanTerms.interestRate}%</b></p>
              <p>Tenure: <b>{data.decision.loanTerms.tenureMonths} Months</b></p>
            </div>
          </div>
          <button className="offer-btn" onClick={() => navigate("/result")}>
            View Full Offer
          </button>
        </div>
      </div>
    </div>
  );
}