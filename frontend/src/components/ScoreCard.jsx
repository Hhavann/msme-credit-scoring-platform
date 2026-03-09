import React from 'react';
import { Gauge } from 'lucide-react';

const ScoreCard = ({ score, maxScore = 1000, title = "Credit Score", riskLevel = "Medium" }) => {
  const percentage = (score / maxScore) * 100;

  let riskColor = 'text-warning';
  if (riskLevel.toLowerCase() === 'low') riskColor = 'text-success';
  if (riskLevel.toLowerCase() === 'high') riskColor = 'text-danger';

  // SVG parameters for circular gauge
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="card text-center relative overflow-hidden flex flex-col items-center">
      <div className="absolute top-4 left-4 text-muted">
        <Gauge size={24} />
      </div>
      <h3 className="text-h4 font-medium mb-6 text-muted w-full text-left ml-16">{title}</h3>

      <div className="relative inline-flex items-center justify-center mb-6">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="var(--color-border)"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`text-primary transition-all duration-1000`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-h1 font-bold text-text">{score}</span>
        </div>
      </div>

      <div className="flex justify-between items-center border-t border-color-border pt-4 px-4 w-full">
        <span className="text-muted">Risk Level:</span>
        <span className={`font-semibold ${riskColor}`}>{riskLevel}</span>
      </div>
    </div>
  );
};

export default ScoreCard;
