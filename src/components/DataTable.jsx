import React, { useState } from 'react';
import { MoreHorizontal, Filter, ArrowUpDown } from 'lucide-react';
import './DataTable.css';

const initialData = [
  { id: 'PRJ-1042', client: 'Acme Corp', manager: 'Sarah Jenkins', status: 'In Progress', budget: '$120,000', completion: 65 },
  { id: 'PRJ-1043', client: 'Globex Inc', manager: 'Michael Chang', status: 'Completed', budget: '$85,000', completion: 100 },
  { id: 'PRJ-1044', client: 'Soylent Corp', manager: 'David Miller', status: 'On Hold', budget: '$45,000', completion: 20 },
  { id: 'PRJ-1045', client: 'Initech', manager: 'Sarah Jenkins', status: 'In Progress', budget: '$210,000', completion: 40 },
  { id: 'PRJ-1046', client: 'Umbrella Corp', manager: 'Jessica Wong', status: 'Planning', budget: '$350,000', completion: 5 },
];

const DataTable = () => {
  const [data, setData] = useState(initialData);

  const getStatusClass = (status) => {
    switch(status) {
      case 'Completed': return 'status-completed';
      case 'In Progress': return 'status-progress';
      case 'On Hold': return 'status-hold';
      case 'Planning': return 'status-planning';
      default: return '';
    }
  };

  return (
    <div className="data-table-container glass">
      <div className="table-header">
        <h3 className="table-title">Active Client Projects</h3>
        <button className="filter-btn">
          <Filter size={16} />
          <span>Filter</span>
        </button>
      </div>

      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>
                <div className="th-content">
                  Project ID <ArrowUpDown size={14} className="sort-icon" />
                </div>
              </th>
              <th>Client</th>
              <th>Manager</th>
              <th>Status</th>
              <th>Budget</th>
              <th>Completion</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                <td className="font-medium">{row.id}</td>
                <td>{row.client}</td>
                <td className="text-muted">{row.manager}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td className="font-medium">{row.budget}</td>
                <td>
                  <div className="progress-container">
                    <div className="progress-bar-bg">
                      <div 
                        className="progress-bar-fill" 
                        style={{ width: `${row.completion}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{row.completion}%</span>
                  </div>
                </td>
                <td className="actions-cell">
                  <button className="action-btn">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
