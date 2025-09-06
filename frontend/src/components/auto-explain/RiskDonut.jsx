import React from 'react';

const RiskDonut = ({ riskLevel, size = 120 }) => {
  const getRiskConfig = (level) => {
    switch (level?.toLowerCase()) {
      case 'high':
        return {
          color: '#ef4444',
          percentage: 85,
          label: 'High Risk'
        };
      case 'medium':
        return {
          color: '#f59e0b',
          percentage: 60,
          label: 'Medium Risk'
        };
      case 'low':
        return {
          color: '#10b981',
          percentage: 25,
          label: 'Low Risk'
        };
      default:
        return {
          color: '#6b7280',
          percentage: 50,
          label: 'Unknown'
        };
    }
  };

  const config = getRiskConfig(riskLevel);
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (config.percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={config.color}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-900">{config.percentage}%</span>
          <span className="text-xs text-gray-500">Risk</span>
        </div>
      </div>

      <div className="mt-4 text-center">
        <h3 className="text-lg font-semibold text-gray-900">{config.label}</h3>
        <p className="text-sm text-gray-600 mt-1">
          {riskLevel?.toLowerCase() === 'high' && 'Multiple abnormal values detected. Consult healthcare provider.'}
          {riskLevel?.toLowerCase() === 'medium' && 'Some values outside normal range. Monitor closely.'}
          {riskLevel?.toLowerCase() === 'low' && 'Most values within normal range. Good overall health status.'}
          {!riskLevel && 'Risk assessment in progress...'}
        </p>
      </div>
    </div>
  );
};

export default RiskDonut;