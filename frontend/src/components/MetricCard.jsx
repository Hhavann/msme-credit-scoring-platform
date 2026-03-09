import React from 'react';

const MetricCard = ({ title, value, trend, trendLabel, icon: Icon }) => {
  return (
    <div className="card metric-card">
      <div className="card-header">
        <h3 className="text-h4 text-muted font-medium">{title}</h3>
        {Icon && <div className="text-secondary"><Icon size={24} /></div>}
      </div>
      <div className="metric-value text-h1 font-bold mb-2">{value}</div>
      {trend !== undefined && (
        <div className={`metric-trend text-small flex items-center gap-2 ${trend >= 0 ? 'text-success' : 'text-danger'}`}>
          <span className="font-semibold">{trend >= 0 ? '+' : ''}{trend}%</span> 
          <span className="text-muted">{trendLabel}</span>
        </div>
      )}
    </div>
  );
};

export default MetricCard;
