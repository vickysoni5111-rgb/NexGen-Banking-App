
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './transactionHistory.css';

const History = () => {
  const [history, setHistory] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('transactionHistory')) || [];
    setHistory(data);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`history-container ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      {/* SIDEBAR SECTION */}
      <aside className="app-sidebar">
        <div className="brand-header">
           <div className="brand-logo">💠</div>
           <h2 className="brand-name">NexGen</h2>
        </div>
        
        <nav className="side-nav">
          <div className="nav-link" onClick={() => navigate('/home')}>🏠 Home</div>
          <div className="nav-link" onClick={() => navigate('/dashboard')}>📊 Dashboard</div>
          <div className="nav-link" onClick={() => navigate('/transactions')}>💸 Transaction</div>
          <div className="nav-link active">📜 History</div>
          <div className="nav-link" onClick={() => navigate('/contacts')}>📱  Contacts</div>
          <div className="nav-link" onClick={() => navigate('/mybanks')}>🏦 My Banks</div>
        </nav>

        <div className="sidebar-footer">
           <button className="theme-toggle-btn" onClick={toggleTheme}>
             {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
           </button>
        </div>
      </aside>

      {/* MAIN CONTENT SECTION */}
      <main className="history-content-area">
        <header className="content-header">
           <div className="history-info">
              <h2 className="page-title">Transaction History</h2>
              <p className="subtitle">{history.length} activities found</p>
           </div>
           <div className="user-profile-mock">
              <div className="profile-dot"></div>
           </div>
        </header>

        <section className="history-list">
          {history.length > 0 ? (
            history.map((item, index) => (
              <div key={index} className="history-row-card">
                <div className="card-left">
                  <div className="avatar-wrapper">
                    <img 
                      src={item.img || "https://i.pravatar.cc/150"} 
                      alt={item.name} 
                      onError={(e)=>{e.target.src="https://i.pravatar.cc/150"}} 
                    />
                  </div>
                  <div className="tx-details">
                    <h4 className="tx-name">{item.name}</h4>
                    <p className="tx-meta">{item.day}, {item.date} • {item.time}</p>
                  </div>
                </div>
                
                <div className="card-right">
                  <p className="tx-amount negative">- ₹{item.amount}</p>
                  <span className="tx-status-badge">Success</span>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📂</div>
              <p>No transactions found. Your history will appear here.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default History;