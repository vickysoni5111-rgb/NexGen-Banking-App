
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './home.css';

// Assets import
import eduImg from './assets/edu1.jpeg';
import bizImg from './assets/bissness.jpeg';
import goldImg from './assets/gold.jpeg';
import homeImg from './assets/home.jpeg';
import khetImg from './assets/khet.jpeg';
import carImg from './assets/car.jpeg';

const Home = () => {
  const navigate = useNavigate();
  const [userName] = useState('Vicky Singh');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const transactions = [
    { id: 1, name: "Amazon Prime", date: "Today, 12:40 PM", amount: "-₹1,499", type: "debit", icon: "📦" },
    { id: 2, name: "Salary Credited", date: "Yesterday", amount: "+₹85,000", type: "credit", icon: "💰" },
    { id: 3, name: "Zomato", date: "24 Dec", amount: "-₹450", type: "debit", icon: "🍕" },
  ];

  const bannerImages = [bizImg, eduImg, homeImg, goldImg, khetImg, carImg];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 4000); // 4 seconds interval
    return () => clearInterval(timer);
  }, [bannerImages.length]);

  return (
    <div className={`nx-app-layout ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      
      {/* SIDEBAR */}
      <aside className="nx-sidebar-premium">
        <div className="nx-brand-section">
          <div className="nx-logo-box">💠</div>
          <h2 className="nx-brand-name">NexGen</h2>
        </div>

        <nav className="nx-nav-menu">
          <div className="nx-nav-item active" onClick={() => navigate('/home')}>🏠 Home</div>
          <div className="nx-nav-item" onClick={() => navigate('/dashboard')}>📊 Dashboard</div>
          <div className="nx-nav-item" onClick={() => navigate('/transactions')}>💸 Transaction</div>
          <div className="nx-nav-item" onClick={() => navigate('/transaction-history')}>📜 History</div>
          <div className="nx-nav-item" onClick={() => navigate('/contacts')}>📱 Contacts</div>
          <div className="nx-nav-item" onClick={() => navigate('/mybanks')}>🏦 My Banks</div>
        </nav>

        <div className="nx-sidebar-bottom">
          <button className="theme-toggle-pill" onClick={() => setIsDarkMode(!isDarkMode)}>
             {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
          <div className="auth-btn-group">
            <button className="logout-btn" onClick={() => navigate('/login')}>Login</button>
            <button className="logout-btn" onClick={() => navigate('/register')}>Register</button>
      </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="nx-main-panel">
        <header className="nx-top-nav">
          <div className="nx-search-wrapper">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search for transactions..." />
          </div>
          <div className="nx-profile-section">
            <div className="user-info-text">
              <span className="welcome-msg">{userName} </span>
            </div>
            <div className="nx-user-avatar">VS</div>
          </div>
        </header>

        {/* ENHANCED HERO SLIDER WITH SMOOTH TRANSITIONS */}
        <section className="nx-hero-slider">
          <div className="slider-canvas" style={{ transform: `translateX(-${currentSlide * 100}%)`, transition: 'transform 0.5s ease-in-out' }}>
            {bannerImages.map((imgSrc, index) => (
              <div key={index} className="promo-slide">
                <img src={imgSrc} alt={`Slide ${index + 1}`} className="slide-image-full" />
                
              </div>
            ))}
          </div>
          <div className="slider-dots">
            {bannerImages.map((_, i) => (
              <div key={i} className={`dot ${currentSlide === i ? 'active' : ''}`} onClick={() => setCurrentSlide(i)}></div>
            ))}
          </div>
          <button className="slider-prev" onClick={() => setCurrentSlide((prev) => (prev - 1 + bannerImages.length) % bannerImages.length)}>‹</button>
          <button className="slider-next" onClick={() => setCurrentSlide((prev) => (prev + 1) % bannerImages.length)}>›</button>
        </section>

        {/* SERVICES WITH HOVER EFFECTS */}
        <section className="nx-services-panel">
          <h3>Quick Services ⚡</h3>
          <div className="services-grid">
            {[
              { name: 'Mobile', icon: '📱' },
              { name: 'Electric', icon: '💡' },
              { name: 'LPG Gas', icon: '⛽' },
              { name: 'DTH', icon: '📡' },
              { name: 'Credit Card', icon: '💳' },
              { name: 'Edu Fee', icon: '🎓' },
              { name: 'Insurance', icon: '🏥' },
              { name: 'More', icon: '➕' }
            ].map((service, idx) => (
              <div key={idx} className="service-card" onClick={() => alert(`Service: ${service.name}`)}>
                <div className="icon-circle">{service.icon}</div>
                <span>{service.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM SECTION WITH IMPROVED LAYOUT */}
        <div className="nx-bottom-row">
          <div className="nx-card-container">
             <div className="nx-credit-card-premium">
                <div className="card-inner">
                  <div className="card-head">
                    <span>NexGen Platinum</span>
                    <span className="visa-logo">VISA</span>
                  </div>
                  <h2 className="card-balance">₹54,230.00</h2>
                  <div className="card-footer">
                    <p>**** **** 7721</p>
                    <p>VICKY SINGH</p>
                  </div>
                </div>
             </div>
             <div className="nx-stats-grid">
                <div className="stat-card">
                   <label>Credit Score</label>
                   <div className="score-meter"><div className="fill" style={{width: '85%'}}></div></div>
                   <span>780 / 900</span>
                </div>
                <div className="stat-card">
                   <label>Monthly Saving</label>
                   <h3>₹12,400</h3>
                </div>
                <div className="stat-card">
                   <label>Total Investments</label>
                   <h3>₹2,50,000</h3>
                </div>
             </div>
          </div>

          <div className="nx-recent-activity">
             <div className="section-header">
               <h3>Recent Transactions</h3>
               <span className="view-all" onClick={() => navigate('/transaction-history')}>See All</span>
             </div>
             <div className="transaction-list">
               {transactions.map(t => (
                 <div key={t.id} className="transaction-item">
                    <div className="t-icon">{t.icon}</div>
                    <div className="t-info"><strong>{t.name}</strong><small>{t.date}</small></div>
                    <span className={`t-amount ${t.type}`}>{t.amount}</span>
                 </div>
               ))}
             </div>
             <button className="send-money-btn" onClick={() => navigate('/transactions')}>Quick Transfer</button>
          </div>
        </div>
      </main>
      
    </div>
  );
};

export default Home;