import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './login.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', mobile: '', email: '', password: '', 
    accountType: 'Savings', city: '', aadhar: '', otp: '' 
  });
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  // Function to send OTP
  const sendOTP = async () => {
    if (!formData.mobile || formData.mobile.length !== 10) {
      return alert("Please enter a valid 10-digit mobile number");
    }
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/send-otp', { mobile: formData.mobile });
      setOtpSent(true);
      alert("OTP sent to your WhatsApp!");
    } catch (err) {
      alert("Error sending OTP: " + err.response?.data?.error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!otpSent) return alert("Please verify OTP first");
    
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/register', formData);
      alert(`🎉 Account Created Successfully! Welcome ${res.data.user}.`);
      navigate('/home');
    } catch (err) {
      alert("Registration Error: " + (err.response?.data?.error || "Invalid OTP"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo">💠 NexGen Bank</div>
          <h1>Create Account</h1>
        </div>

        <form onSubmit={handleRegister} className="registration-grid">
          <div className="input-box">
            <label>Full Name</label>
            <input type="text" required onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>

          <div className="input-box">
            <label>WhatsApp Number</label>
            <div style={{ display: 'flex', gap: '5px' }}>
              <input type="tel" required onChange={(e) => setFormData({...formData, mobile: e.target.value})} />
              <button type="button" onClick={sendOTP} className="otp-btn" disabled={loading}>
                {otpSent ? "Resend" : "Send OTP"}
              </button>
            </div>
          </div>

          {otpSent && (
            <div className="input-box full-width animate-fade-in">
              <label>Enter 6-Digit OTP</label>
              <input 
                type="text" 
                placeholder="Check your WhatsApp" 
                required 
                onChange={(e) => setFormData({...formData, otp: e.target.value})} 
                style={{ border: '2px solid #2563eb', background: '#f0f7ff' }}
              />
            </div>
          )}

          <div className="input-box">
            <label>Email Address</label>
            <input type="email" required onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>

          <div className="input-box">
            <label>Aadhar Number</label>
            <input type="text" required onChange={(e) => setFormData({...formData, aadhar: e.target.value})} />
          </div>

          <div className="input-box">
            <label>Account Type</label>
            <select onChange={(e) => setFormData({...formData, accountType: e.target.value})}>
              <option value="Savings">Savings</option>
              <option value="Current">Current</option>
            </select>
          </div>

          <div className="input-box">
            <label>City</label>
            <input type="text" required onChange={(e) => setFormData({...formData, city: e.target.value})} />
          </div>

          <div className="input-box full-width">
            <label>Password</label>
            <input type="password" required onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>

          <button type="submit" className="reg-btn" disabled={loading || !otpSent}>
            {loading ? "Verifying..." : "Complete Registration"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;