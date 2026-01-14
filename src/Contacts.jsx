import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './contacts.css'; 

const Contacts = () => {
  const navigate = useNavigate();
  // Dark Mode State add ki gayi hai
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const contactsData = [
    { id: 1, name: "Rudra Pratap", mobile: "9876543210", img: "https://i.pravatar.cc/150?u=1", bank: "SBI", acc: "3322110044" },
    { id: 2, name: "Rani Sharma", mobile: "9123456789", img: "https://i.pravatar.cc/150?u=2", bank: "HDFC Bank", acc: "5566778899" },
    { id: 3, name: "Sita Verma", mobile: "9988776655", img: "https://i.pravatar.cc/150?u=3", bank: "ICICI Bank", acc: "1122334455" },
    { id: 4, name: "Gita Singh", mobile: "8877665544", img: "https://i.pravatar.cc/150?u=4", bank: "Axis Bank", acc: "9900887766" },
    { id: 5, name: "Amit Kumar", mobile: "7766554433", img: "https://i.pravatar.cc/150?u=5", bank: "PNB", acc: "4455663322" },
    { id: 6, name: "Priya Raj", mobile: "9001122334", img: "https://i.pravatar.cc/150?u=6", bank: "HDFC Bank", acc: "1212343456" },
    { id: 7, name: "Rahul Dev", mobile: "9555666777", img: "https://i.pravatar.cc/150?u=7", bank: "SBI", acc: "8899776655" },
    { id: 8, name: "Sneha Kapoor", mobile: "9444333222", img: "https://i.pravatar.cc/150?u=8", bank: "Axis Bank", acc: "4433221100" },
    { id: 9, name: "Deepak Jha", mobile: "9111222333", img: "https://i.pravatar.cc/150?u=9", bank: "ICICI Bank", acc: "6677889900" },
    { id: 10, name: "Vikram Soni", mobile: "9777888999", img: "https://i.pravatar.cc/150?u=10", bank: "BOB", acc: "2233445566" },
  ];

  return (
    <div className={`contacts-container ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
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
          <div className="nav-link" onClick={() => navigate('/transaction-history')}>📜 History</div>
          <div className="nav-link active">📱 Contacts</div>
          <div className="nav-link" onClick={() => navigate('/mybanks')}>🏦 My Banks</div>
        </nav>

        <div className="sidebar-footer">
           <button className="theme-toggle-btn" onClick={toggleTheme}>
             {isDarkMode ? '☀️ Light' : '🌙 Dark'}
           </button>
           <button className="logout-btn" onClick={() => navigate('/login')}>Login</button>
            <button className="logout-btn" onClick={() => navigate('/register')}>Register</button>

        </div>
      </aside>

      {/* MAIN CONTENT SECTION */}
      <main className="contacts-content-area">
        <header className="content-header">
           <div className="search-wrapper">
             <input type="text" placeholder="Search contacts..." className="search-input" />
           </div>
        </header>

        <div className="content-body">
          <h2 className="page-title">Send Money To</h2>
          <div className="contacts-list">
            {contactsData.map((person) => (
              <div key={person.id} className="contact-card">
                <div className="contact-details">
                  <img src={person.img} alt={person.name} className="contact-img" />
                  <div className="contact-text">
                    <h4 className="contact-name">{person.name}</h4>
                    <p className="contact-phone">{person.mobile.replace(/(\d{2})\d{4}(\d{4})/, '$1****$2')}</p>
                  </div>
                </div>
                <button 
                  className="pay-btn-primary" 
                  onClick={() => navigate('/transactions', { state: { person } })}
                >
                  Pay Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contacts;