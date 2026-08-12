import React from 'react';
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import './KpiCards.css';

const KpiCards = () => {
  const kpis = [
    {
      title: 'Total Revenue',
      value: '$2.4M',
      change: '+12.5%',
      isPositive: true,
      icon: <DollarSign size={24} />,
      color: 'primary',
      chartData: [{v: 10}, {v: 15}, {v: 12}, {v: 18}, {v: 24}, {v: 22}, {v: 30}],
      chartColor: 'var(--primary)'
    },
    {
      title: 'Active Clients',
      value: '142',
      change: '+5.2%',
      isPositive: true,
      icon: <Users size={24} />,
      color: 'success',
      chartData: [{v: 130}, {v: 132}, {v: 135}, {v: 134}, {v: 138}, {v: 140}, {v: 142}],
      chartColor: 'var(--success)'
    },
    {
      title: 'Project Success Rate',
      value: '94%',
      change: '-1.2%',
      isPositive: false,
      icon: <Activity size={24} />,
      color: 'warning',
      chartData: [{v: 98}, {v: 97}, {v: 97}, {v: 95}, {v: 96}, {v: 95}, {v: 94}],
      chartColor: 'var(--danger)'
    },
    {
      title: 'Avg. Profit Margin',
      value: '32%',
      change: '+4.1%',
      isPositive: true,
      icon: <TrendingUp size={24} />,
      color: 'secondary',
      chartData: [{v: 25}, {v: 26}, {v: 28}, {v: 27}, {v: 29}, {v: 31}, {v: 32}],
      chartColor: 'var(--secondary)'
    }
  ];

  return (
    <div className="kpi-grid">
      {kpis.map((kpi, index) => (
        <div key={index} className="kpi-card glass">
          <div className="kpi-header">
            <span className="kpi-title">{kpi.title}</span>
            <div className={`kpi-icon-wrapper ${kpi.color}`}>
              {kpi.icon}
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{kpi.value}</h3>
            <div className={`kpi-change ${kpi.isPositive ? 'positive' : 'negative'}`}>
              <span>{kpi.change}</span>
              <span className="kpi-change-text">vs last month</span>
            </div>
          </div>
          
          <div className="kpi-sparkline">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={kpi.chartData}>
                <Line 
                  type="monotone" 
                  dataKey="v" 
                  stroke={kpi.chartColor} 
                  strokeWidth={2} 
                  dot={false} 
                  isAnimationActive={true} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KpiCards;
