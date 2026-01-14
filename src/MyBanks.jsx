import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './mybanks.css';

// Assets import (Path check kar lein)
import gpayIcon from './assets/googlepay.jpeg';

const MyBanks = () => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const accounts = [
    { id: 1, bank: 'State Bank of India', balance: '50,000', accNo: '4412', holder: 'KAVITA', type: 'SAVINGS', color: 'linear-gradient(135deg, #2563eb, #3b82f6)' },
    { id: 2, bank: 'Canara Bank', balance: '80,000', accNo: '9088', holder: 'KAVITA', type: 'CURRENT', color: 'linear-gradient(135deg, #059669, #10b981)' },
    { id: 3, bank: 'Bank of India', balance: '90,000', accNo: '1122', holder: 'KAVITA', type: 'SAVINGS', color: 'linear-gradient(135deg, #dc2626, #ef4444)' }
  ];

  return (
    <div className={`banks-layout ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      
      {/* SIDEBAR - Same as Transactions Page */}
      <aside className="app-sidebar">
        <div className="brand-header">
          <div className="brand-logo">💠</div>
          <h2 className="brand-name">NexGen</h2>
        </div>
        <nav className="side-nav">
          <div className="nav-link" onClick={() => navigate('/home')}>🏠 Home</div>
          <div className="nav-link" onClick={() => navigate('/transactions')}>💸 Transaction</div>
          <div className="nav-link" onClick={() => navigate('/transaction-history')}>📜 History</div>
          <div className="nav-link" onClick={() => navigate('/contacts')}>👥 Contacts</div>
          <div className="nav-link active">🏦 My Banks</div>
        </nav>
        <div className="sidebar-footer">
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="banks-main-content">
        <header className="banks-top-bar">
          <div className="header-text">
            <h1>My Bank Accounts</h1>
            <p>Manage your linked bank accounts and balances</p>
          </div>
          <button className="link-bank-btn">+ Link New Bank</button>
        </header>

        <div className="premium-cards-grid">
          {accounts.map((acc) => (
            <div className="bank-card-v2" key={acc.id} style={{ background: acc.color }}>
              <div className="card-inner-top">
                <div className="bank-meta">
                  <div className="bank-icon-bg">🏦</div>
                  <div>
                    <h3 className="bank-title">{acc.bank}</h3>
                    <span className="type-tag">{acc.type}</span>
                  </div>
                </div>
                <img src={gpayIcon} alt="UPI" className="card-upi-logo" />
              </div>

              <div className="card-inner-mid">
                <label>Available Balance</label>
                <h2 className="balance-text">₹{acc.balance}</h2>
              </div>

              <div className="card-inner-bottom">
                <div className="acc-number-display">
                  <span>•••• •••• ••••</span> {acc.accNo}
                </div>
                <div className="card-footer-info">
                  <div>
                    <label>CARD HOLDER</label>
                    <p>{acc.holder}</p>
                  </div>
                  <div className="visa-brand">VISA</div>
                </div>
              </div>
              
              {/* Golden Chip Ornament */}
              <div className="card-chip"></div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default MyBanks;