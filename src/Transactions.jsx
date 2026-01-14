// import React, { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import './transactions.css';

// const Transactions = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   const [step, setStep] = useState(1);
//   const [pin, setPin] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [smsSent, setSmsSent] = useState(false); 
  
//   const [formData, setFormData] = useState({
//     senderName: 'Vicky Singh', 
//     senderMobile: '7733012890', 
//     receiverName: '',
//     receiverAccount: '',
//     bankName: 'HDFC Bank',
//     amount: '',
//     method: 'GPay',
//     remark: '',
//     receiverImg: '' // Photo save karne ke liye naya field
//   });

//   // Contacts se data catch karna
//   useEffect(() => {
//     if (location.state && location.state.person) {
//       const p = location.state.person;
//       setFormData(prev => ({
//         ...prev,
//         receiverName: p.name,
//         receiverAccount: p.acc,
//         bankName: p.bank,
//         receiverMobile: p.mobile,
//         receiverImg: p.img // Person ki pic yahan save ho rahi hai
//       }));
//     }
//   }, [location.state]);

//   const nextStep = (e) => { 
//     e.preventDefault(); 
//     if (formData.senderMobile.length < 10) {
//       alert("Please enter a valid 10-digit mobile number");
//       return;
//     }
//     setStep(2); 
//   };

//   // --- Naya Memory Function (LocalStorage History) ---
//   const saveToHistory = () => {
//     const newTransaction = {
//       id: Date.now(),
//       name: formData.receiverName,
//       img: formData.receiverImg || "https://i.pravatar.cc/150", // Default pic agar na ho
//       amount: formData.amount,
//       date: new Date().toLocaleDateString('en-GB'), // 23/12/2025 format
//       day: new Date().toLocaleDateString('en-US', { weekday: 'long' }), // Monday, Tuesday etc.
//       time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//       status: "Success"
//     };

//     // Purani history nikalna aur naya record add karna
//     const existingHistory = JSON.parse(localStorage.getItem('transactionHistory')) || [];
//     localStorage.setItem('transactionHistory', JSON.stringify([newTransaction, ...existingHistory]));
//   };

//   const handleFinalPayment = async () => {
//     if (pin !== "1234") {
//       alert("Incorrect Security PIN!");
//       return;
//     }

//     setLoading(true);
//     try {
//       // 1. Backend API call (WhatsApp Alert)
//       const res = await axios.post('http://localhost:5000/api/transactions', { ...formData, pin });
      
//       if(res.status === 201) {
//         // 2. Save to Local Memory (History Page ke liye)
//         saveToHistory();

//         setSmsSent(true); 
//         setStep(3); 
        
//         // Success screen dikhane ke baad redirect
//         setTimeout(() => {
//           navigate('/transaction-history');
//         }, 4000);
//       }
//     } catch (err) {
//       console.error(err);
//       // Agar backend off hai tab bhi testing ke liye local history save kar sakte hain
//       // saveToHistory(); 
//       alert(err.response?.data?.error || "Transaction Failed!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="tx-page-v3">
//       {smsSent && (
//         <div className="sms-toast">
//           <div className="sms-icon">📱</div>
//           <div className="sms-text">
//             <strong>WhatsApp Alert Sent!</strong>
//             <p>Receipt sent to +91 {formData.senderMobile}</p>
//           </div>
//         </div>
//       )}

//       {step === 1 && (
//         <div className="tx-container main-card animate-in">
//           <div className="tx-header">
//             <span className="badge">SECURE GATEWAY</span>
//             <h2>Transfer Funds</h2>
//             <p>Fill recipient details to initiate transfer</p>
//           </div>
//           <form className="tx-grid" onSubmit={nextStep}>
//             <div className="input-group">
//               <label>Your WhatsApp Number</label>
//               <input 
//                 type="tel" required placeholder="10-digit Mobile No." 
//                 value={formData.senderMobile}
//                 onChange={(e) => setFormData({...formData, senderMobile: e.target.value})} 
//               />
//             </div>
//             <div className="input-group">
//               <label>Recipient Name</label>
//               <input 
//                 type="text" required placeholder="Full Name" 
//                 value={formData.receiverName}
//                 onChange={(e) => setFormData({...formData, receiverName: e.target.value})} 
//               />
//             </div>
//             <div className="input-group">
//               <label>Select Recipient Bank</label>
//               <select value={formData.bankName} onChange={(e) => setFormData({...formData, bankName: e.target.value})}>
//                 <option>HDFC Bank</option>
//                 <option>State Bank of India</option>
//                 <option>ICICI Bank</option>
//                 <option>Axis Bank</option>
//                 <option>Bank of Baroda</option>
//               </select>
//             </div>
//             <div className="input-group">
//               <label>Account Number</label>
//               <input 
//                 type="text" required placeholder="12 Digit Account No." 
//                 value={formData.receiverAccount}
//                 onChange={(e) => setFormData({...formData, receiverAccount: e.target.value})} 
//               />
//             </div>
//             <div className="input-group">
//               <label>Amount (USD)</label>
//               <input type="number" required placeholder="0.00" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
//             </div>
//             <div className="input-group">
//               <label>Remark (Optional)</label>
//               <input type="text" placeholder="e.g. Rent, Fees" value={formData.remark} onChange={(e) => setFormData({...formData, remark: e.target.value})} />
//             </div>
//             <div className="input-group full">
//               <label>Payment Method</label>
//               <div className="method-chips">
//                 {['GPay', 'PhonePe', 'NetBanking'].map(m => (
//                   <div key={m} className={`chip ${formData.method === m ? 'active' : ''}`} onClick={() => setFormData({...formData, method: m})}>
//                     {m}
//                   </div>
//                 ))}
//               </div>
//             </div>
//             <button type="submit" className="primary-btn">Review Transfer Details</button>
//           </form>
//         </div>
//       )}

//       {step === 2 && (
//         <div className="tx-container summary-card animate-in">
//           <div className="tx-header">
//              <h2>Confirm Payment</h2>
//              <p>Verify details before final processing</p>
//           </div>
//           <div className="summary-list">
//             <div className="s-item"><span>Sender:</span> <strong>{formData.senderName}</strong></div>
//             <div className="s-item"><span>Recipient:</span> <strong>{formData.receiverName}</strong></div>
//             <div className="s-item"><span>Bank:</span> <strong>{formData.bankName}</strong></div>
//             <div className="s-item"><span>Account:</span> <strong>{formData.receiverAccount}</strong></div>
//             <div className="s-item amount-large"><span>Total Amount:</span> <strong>${formData.amount}</strong></div>
//           </div>
//           <div className="pin-section">
//             <label>Enter 4-Digit Security PIN</label>
//             <input 
//               type="password" className="pin-input" maxLength="4" placeholder="● ● ● ●" 
//               value={pin} onChange={(e) => setPin(e.target.value)} 
//             />
//           </div>
//           <div className="btn-group" style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
//             <button className="sec-btn" onClick={() => setStep(1)} style={{flex: 1}}>Edit</button>
//             <button className="primary-btn" onClick={handleFinalPayment} disabled={loading} style={{flex: 2, marginTop: 0}}>
//               {loading ? "Authorizing..." : "Pay Securely Now"}
//             </button>
//           </div>
//         </div>
//       )}

//       {step === 3 && (
//         <div className="success-overlay">
//           <div className="success-box animate-pop">
//             <div className="check-circle">✓</div>
//             <h2>Transaction Successful</h2>
//             <p>Transfer of <strong>${formData.amount}</strong> to <strong>{formData.receiverName}</strong> is complete.</p>
//             <div className="tx-receipt">
//               <div className="receipt-row"><span>Ref No:</span> <span>NEX{Math.floor(100000 + Math.random() * 900000)}</span></div>
//               <div className="receipt-row"><span>Date:</span> <span>{new Date().toLocaleString()}</span></div>
//               <div className="receipt-row"><span>Status:</span> <span style={{color: '#28a745', fontWeight: 'bold'}}>Completed</span></div>
//             </div>
//             <button className="primary-btn" onClick={() => navigate('/transaction-history')}>
//               Go to History
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Transactions;


import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './transactions.css';

// ✅ Image Imports (Aapke folder structure ke hisaab se)
import gpayLogo from './assets/googlepay.jpeg';
import phonepeLogo from './assets/phonepay.jpeg'; 
import paytmLogo from './assets/paytm.jpeg';

const Transactions = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [step, setStep] = useState(1);
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [smsSent, setSmsSent] = useState(false); 
  const [isDarkMode, setIsDarkMode] = useState(false); // Theme state
  
  const [formData, setFormData] = useState({
    senderName: 'Vicky Singh', 
    senderMobile: '7733012890', 
    receiverName: '',
    receiverAccount: '',
    bankName: 'HDFC Bank',
    amount: '',
    method: 'GPay',
    remark: '',
    receiverImg: '' 
  });

  useEffect(() => {
    if (location.state && location.state.person) {
      const p = location.state.person;
      setFormData(prev => ({
        ...prev,
        receiverName: p.name,
        receiverAccount: p.acc,
        bankName: p.bank,
        receiverMobile: p.mobile,
        receiverImg: p.img 
      }));
    }
  }, [location.state]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const nextStep = (e) => { 
    e.preventDefault(); 
    if (formData.senderMobile.length < 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
    setStep(2); 
  };

  const saveToHistory = () => {
    const newTransaction = {
      id: Date.now(),
      name: formData.receiverName,
      img: formData.receiverImg || "https://i.pravatar.cc/150", 
      amount: formData.amount,
      date: new Date().toLocaleDateString('en-GB'),
      day: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "Success"
    };
    const existingHistory = JSON.parse(localStorage.getItem('transactionHistory')) || [];
    localStorage.setItem('transactionHistory', JSON.stringify([newTransaction, ...existingHistory]));
  };

  const handleFinalPayment = async () => {
    if (pin !== "1234") {
      alert("Incorrect Security PIN!");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/transactions', { ...formData, pin });
      if(res.status === 201) {
        saveToHistory();
        setSmsSent(true); 
        setStep(3); 
        setTimeout(() => { navigate('/transaction-history'); }, 4000);
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Transaction Failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`tx-page-v3 ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      
      {/* SIDEBAR REPLICATED FROM YOUR PREVIOUS DESIGN */}
      <aside className="app-sidebar">
        <div className="brand-header">
          <div className="brand-logo">💠</div>
          <h2 className="brand-name">NexGen</h2>
        </div>
        <nav className="side-nav">
          <div className="nav-link" onClick={() => navigate('/home')}>🏠 Home</div>
          <div className="nav-link active">💸 Transaction</div>
          <div className="nav-link" onClick={() => navigate('/transaction-history')}>📜 History</div>
          <div className="nav-link" onClick={() => navigate('/contacts')}>👥 Contacts</div>
         <div className="nav-link" onClick={() => navigate('/mybanks')}>🏦 My Banks</div>
     
        </nav>
        <div className="sidebar-footer">
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </aside>

      {/* TOAST NOTIFICATION */}
      {smsSent && (
        <div className="sms-toast">
          <div className="sms-icon">📱</div>
          <div className="sms-text">
            <strong>WhatsApp Alert Sent!</strong>
            <p>Receipt sent to +91 {formData.senderMobile}</p>
          </div>
        </div>
      )}

      <main className="tx-content-area">
        {step === 1 && (
          <div className="form-card-wrapper animate-in">
            <div className="form-header-box">
              <span className="secure-badge">🛡️ SECURE GATEWAY</span>
              <h1>Transfer Funds</h1>
            
            </div>
            
            <form className="input-grid-layout" onSubmit={nextStep}>
              <div className="input-field-group">
                <label>Your WhatsApp Number</label>
                <input type="tel" required className="styled-input" value={formData.senderMobile} onChange={(e) => setFormData({...formData, senderMobile: e.target.value})} />
              </div>
              
              <div className="input-field-group">
                <label>Recipient Name</label>
                <input type="text" className="styled-input readonly" value={formData.receiverName} readOnly />
              </div>

              <div className="input-field-group">
                <label>Select Recipient Bank</label>
                <select className="styled-input" value={formData.bankName} onChange={(e) => setFormData({...formData, bankName: e.target.value})}>
                  <option>HDFC Bank</option>
                  <option>State Bank of India</option>
                  <option>ICICI Bank</option>
                  <option>Bank of India</option>
                </select>
              </div>

              <div className="input-field-group">
                <label>Amount (INR)</label>
                <input type="number" required className="styled-input" placeholder="₹ 0.00" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
              </div>

              <div className="input-field-group full-width">
                <label>Remark (Optional)</label>
                <input type="text" className="styled-input" placeholder="e.g. Rent, Gift" value={formData.remark} onChange={(e) => setFormData({...formData, remark: e.target.value})} />
              </div>

              {/* PAYMENT LOGOS SECTION */}
              <div className="payment-selection full-width">
                <label className="section-label">Select Payment Method</label>
                <div className="small-card-container">
                  <div className={`mini-payment-card ${formData.method === 'GPay' ? 'selected' : ''}`} onClick={() => setFormData({...formData, method: 'GPay'})}>
                    <img src={gpayLogo} alt="GPay" className="mini-logo" />
                    <span>GPay</span>
                  </div>
                  <div className={`mini-payment-card ${formData.method === 'PhonePe' ? 'selected' : ''}`} onClick={() => setFormData({...formData, method: 'PhonePe'})}>
                    <img src={phonepeLogo} alt="PhonePe" className="mini-logo" />
                    <span>PhonePe</span>
                  </div>
                  <div className={`mini-payment-card ${formData.method === 'Paytm' ? 'selected' : ''}`} onClick={() => setFormData({...formData, method: 'Paytm'})}>
                    <img src={paytmLogo} alt="Paytm" className="mini-logo" />
                    <span>Paytm</span>
                  </div>
                </div>
              </div>

              <button type="submit" className="main-submit-btn">Review Transfer Details</button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="form-card-wrapper animate-in summary-mode">
             <div className="form-header-box">
              <h2>Confirm Payment</h2>
              <p>Verify details before final processing</p>
            </div>
            <div className="summary-list">
              <div className="s-item"><span>To:</span> <strong>{formData.receiverName}</strong></div>
              <div className="s-item"><span>Bank:</span> <strong>{formData.bankName}</strong></div>
              <div className="s-item amount-large"><span>Total Amount:</span> <strong>₹{formData.amount}</strong></div>
            </div>
            <div className="pin-section">
              <label>Enter 4-Digit Security PIN</label>
              <input type="password" className="pin-input-styled" maxLength="4" placeholder="● ● ● ●" value={pin} onChange={(e) => setPin(e.target.value)} />
            </div>
            <div className="btn-group-row">
              <button className="sec-btn" onClick={() => setStep(1)}>Back</button>
              <button className="main-submit-btn" onClick={handleFinalPayment} disabled={loading}>
                {loading ? "Authorizing..." : "Pay Securely Now"}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="success-overlay animate-pop">
            <div className="success-box">
              <div className="check-circle-anim">✓</div>
              <h2>Payment Successful</h2>
              <p>Transfer of <strong>₹{formData.amount}</strong> completed.</p>
              <div className="receipt-mini">
                <div className="r-row"><span>Ref:</span> <span>NEX{Math.floor(100000 + Math.random() * 900000)}</span></div>
                <div className="r-row"><span>Method:</span> <span>{formData.method}</span></div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Transactions;