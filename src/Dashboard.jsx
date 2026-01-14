


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';



const Dashboard = () => {
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isOnline, setIsOnline] = useState(true);
  const [balance, setBalance] = useState(54230.0);
  const [creditScore, setCreditScore] = useState(780);
  const [notifications, setNotifications] = useState([]);
  const [transactions, setTransactions] = useState([
    { id: 1, icon: '🍎', title: 'Apple Store', subtitle: 'Shopping • Dec 21, 2025', amount: -149.0, type: 'expense' },
    { id: 2, icon: '💰', title: 'Salary Deposit', subtitle: 'Income • Dec 20, 2025', amount: 4200.0, type: 'income' },
  ]);
  const [spendingData, setSpendingData] = useState([
    { category: 'Food', amount: 1200, color: '#FF6384' },
    { category: 'Transport', amount: 800, color: '#36A2EB' },
    { category: 'Entertainment', amount: 600, color: '#FFCE56' },
    { category: 'Utilities', amount: 400, color: '#4BC0C0' },
  ]);

  const savingsPercent = 40;
  const checkingPercent = 50;
  const investmentsPercent = 10;

  // --- LOGIC FUNCTIONS ---
  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const scoreLabel = creditScore >= 740 ? 'GREAT' : creditScore >= 670 ? 'GOOD' : 'FAIR';

  // --- REAL-TIME UPDATES (EFFECTS) ---
  useEffect(() => {
    const bInterval = setInterval(() => {
      setBalance((prev) => prev + (Math.random() - 0.5) * 100);
    }, 5000);
    
    const cInterval = setInterval(() => {
      setCreditScore((prev) => Math.max(300, Math.min(850, prev + (Math.random() - 0.5) * 10)));
    }, 10000);

    const tInterval = setInterval(() => {
      const newTx = {
        id: Date.now(),
        icon: '🛒',
        title: 'Online Purchase',
        subtitle: 'E-commerce • Just now',
        amount: parseFloat(`-${(Math.random() * 200).toFixed(2)}`),
        type: 'expense',
      };
      setTransactions((prev) => [newTx, ...prev.slice(0, 4)]);
    }, 15000);

    const nInterval = setInterval(() => {
      const newNotif = {
        id: Date.now(),
        message: 'Your credit score has been updated!',
        time: 'Just now',
      };
      setNotifications((prev) => [newNotif, ...prev.slice(0, 2)]);
    }, 20000);

    return () => {
      clearInterval(bInterval);
      clearInterval(cInterval);
      clearInterval(tInterval);
      clearInterval(nInterval);
    };
  }, []);

  return (
    <div className={`db-shell ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      
      {/* --- NEW NEXGEN SIDEBAR --- */}
      <aside className="db-sidebar">
        <div className="brand-header" onClick={() => navigate('/')}>
          <div className="brand-logo">💠</div>
          <h2 className="brand-name">NexGen</h2>
        </div>

        <nav className="side-nav">
         
          <div className="nav-link" onClick={() => navigate('/home')}>
            <span className="nav-icon">🏠</span> Home
          </div>
          <div className="nav-link active" onClick={() => navigate('/dashboard')}>
            <span className="nav-icon">📊</span> Dashboard
          </div>
          <div className="nav-link" onClick={() => navigate('/transactions')}>
            <span className="nav-icon">💸</span> Transaction
          </div>
          <div className="nav-link" onClick={() => navigate('/transaction-history')}>
            <span className="nav-icon">📜</span> History
          </div>
          <div className="nav-link" onClick={() => navigate('/mybanks')}>
            <span className="nav-icon">🏦</span> My Banks
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="user-mini-card">
          
            <div className="user-info">
              
              <div 
                className={`status-pill ${isOnline ? 'online' : 'offline'}`}
                onClick={() => setIsOnline(!isOnline)}
              >
                <span className="dot"></span> {isOnline ? 'Online' : 'Offline'}
              </div>
            </div>
          </div>

          <div className="footer-actions">
                <button className="theme-toggle-pill" onClick={() => setIsDarkMode(!isDarkMode)}>
             {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="db-main">
        <header className="db-header">
          <div className="header-text">
           
          </div>
          <div className="db-search-wrap">
            <span className="db-search-icon">🔍</span>
            <input placeholder="Search transactions, accounts..." />
          </div>
        </header>

        {/* Top Statistics Row */}
        <section className="db-row db-top-row">
          <article className="db-card db-balance-card">
            <div className="db-balance-left">
              <p className="db-label">Total Current Balance</p>
              <h2>${balance.toFixed(2)}</h2>
              <div className="db-pill-row">
                <span className="db-chip">Savings {savingsPercent}%</span>
                <span className="db-chip">Checking {checkingPercent}%</span>
              </div>
            </div>
            <div className="db-balance-chart">
              <div className="db-donut">
                <div className="db-donut-seg s" style={{ '--val': savingsPercent }} />
                <div className="db-donut-seg c" style={{ '--val': checkingPercent }} />
                <div className="db-donut-center"><span>Assets</span></div>
              </div>
            </div>
          </article>

          <article className="db-card db-score-card">
            <p className="db-label">Credit Score</p>
            <div className="db-gauge-wrap">
              <div className="db-gauge">
                <div className="db-gauge-fill" style={{ '--score': creditScore }} />
              </div>
              <div className="db-gauge-text">
                <span className="db-score-value">{creditScore}</span>
                <span className="db-score-label">{scoreLabel}</span>
              </div>
            </div>
          </article>

          <article className="db-card db-spending-card">
            <p className="db-label">Monthly Spending</p>
            <div className="db-spending-bars">
              {spendingData.map((item, idx) => (
                <div key={idx} className="db-bar-item">
                  <div className="db-bar" style={{ height: `${(item.amount / 1200) * 100}%`, backgroundColor: item.color }}></div>
                  <span className="db-bar-label">{item.category}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* Middle Row: Notifications & Transactions */}
        <section className="db-row db-mid-row">
          <article className="db-card db-notif">
            <h3>Live Notifications</h3>
            <div className="db-notif-list">
              {notifications.length === 0 && <p className="db-muted">No alerts yet.</p>}
              {notifications.map((n) => (
                <div key={n.id} className="db-notif-item">
                  <div className="db-notif-dot" />
                  <div><p>{n.message}</p><small>{n.time}</small></div>
                </div>
              ))}
            </div>
          </article>

          <article className="db-card db-tx">
            <div className="db-row-header">
              <h3>Recent Transactions</h3>
              <button className="db-link-btn" onClick={() => navigate('/transaction-history')}>View All</button>
            </div>
            <div className="db-tx-list">
              {transactions.map((tx) => (
                <div key={tx.id} className="db-tx-item">
                  <div className="db-tx-left">
                    <div className="db-tx-icon">{tx.icon}</div>
                    <div>
                      <p className="db-tx-title">{tx.title}</p>
                      <p className="db-tx-sub">{tx.subtitle}</p>
                    </div>
                  </div>
                  <p className={`db-tx-amt ${tx.type === 'income' ? 'inc' : 'exp'}`}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>

      {/* Right Column: Cards & Goals */}
      <aside className="db-right">
        <section className="db-card db-bank-card blue-gradient">
          <div className="db-bank-top">
            <p>Horizon Platinum</p>
            <span className="db-bank-chip">⚡</span>
          </div>
          <h2>${balance.toFixed(2)}</h2>
          <div className="db-bank-bottom">
            <p>•••• 7721</p>
            <p>12 / 28</p>
          </div>
        </section>

        <section className="db-card db-goals">
          <h3>Financial Goals</h3>
          <div className="db-goal-item">
            <p>Emergency Fund (75%)</p>
            <div className="db-progress-bar"><div className="db-progress-fill" style={{ width: '75%' }}></div></div>
          </div>
          <div className="db-goal-item">
            <p>Vacation (50%)</p>
            <div className="db-progress-bar"><div className="db-progress-fill" style={{ width: '50%' }}></div></div>
          </div>
        </section>
      </aside>
    </div>
  );
};

export default Dashboard;