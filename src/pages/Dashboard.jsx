import React from 'react';
import KpiCards from '../components/KpiCards';
import DataTable from '../components/DataTable';
import RevenueChart from '../components/RevenueChart';

const Dashboard = () => {
  return (
    <div className="dashboard-content">
      <div className="dashboard-header-title">
        <h1>Consulting Analytics</h1>
        <p>Welcome back, Alex. Here's your high-level overview.</p>
      </div>
      
      <div className="dashboard-grid">
        <KpiCards />
        
        <div className="dashboard-row">
          <div className="chart-container">
            <RevenueChart />
          </div>
          <div className="table-container">
            <DataTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
