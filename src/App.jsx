

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Home from './Home';
// import Dashboard from './Dashboard';
// import Transactions from './Transactions';
// import Contacts from './Contacts';
// import TransactionHistory from './TransactionHistory'; // Check spelling!

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/home" element={<Home />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/transactions" element={<Transactions />} />
//         <Route path="/transaction-history" element={<TransactionHistory />} />
//         <Route path="/contacts" element={<Contacts />} />
//         <Route path="/login" element={<Login />} />
//   <Route path="/register" element={<Register />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Sare Components ka Import
import Home from './Home';
import Dashboard from './Dashboard';
import Transactions from './Transactions';
import Contacts from './Contacts';
import TransactionHistory from './TransactionHistory';
import Login from './Login';      // Aapne ye pehle import nahi kiya tha
import Register from './Register';
import MyBanks from './MyBanks'; // Aapne ye pehle import nahi kiya tha

function App() {
  return (
    <Router>
      <Routes>
        {/* Default Route: Jab koi site khole toh seedha Home dikhe */}
        <Route path="/home" element={<Home />} />
        
        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* App Features Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/transaction-history" element={<TransactionHistory />} />
        <Route path="/contacts" element={<Contacts />} />
             <Route path="/mybanks" element={<MyBanks/>} />

        {/* Agar koi galat URL dale toh Home par redirect karde */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;