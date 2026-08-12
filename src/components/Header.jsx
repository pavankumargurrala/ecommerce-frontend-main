import React from 'react';
import { Search, Bell, Calendar } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header glass">
      <div className="header-search">
        <Search size={18} className="search-icon" />
        <input 
          type="text" 
          placeholder="Search projects, clients, or reports..." 
          className="search-input"
        />
      </div>
      
      <div className="header-actions">
        <div className="date-selector glass">
          <Calendar size={16} className="text-muted" />
          <span>This Month</span>
        </div>
        
        <button className="icon-btn">
          <Bell size={20} />
          <span className="notification-dot animate-pulse-glow"></span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">
            <img src="https://i.pravatar.cc/150?img=11" alt="User avatar" />
          </div>
          <div className="user-info">
            <span className="user-name">Alex Consultant</span>
            <span className="user-role">Senior Partner</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
