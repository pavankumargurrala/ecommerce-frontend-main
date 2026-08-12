import React from 'react';

const PlaceholderPage = ({ title, description }) => {
  return (
    <div className="dashboard-content">
      <div className="dashboard-header-title">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="glass" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>This module is currently under construction.</p>
      </div>
    </div>
  );
};

export default PlaceholderPage;
