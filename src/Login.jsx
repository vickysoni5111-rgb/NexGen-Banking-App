import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './login.css'; 

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ mobile: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/login', credentials);
      
      // User data ko local storage mein save karein taaki dashboard par use kar sakein
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      alert(`👋 Welcome back, ${res.data.user.name}!`);
      navigate('/home'); // Login ke baad dashboard par bhejein
    } catch (err) {
      alert(err.response?.data?.error || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card animate-fade-in">
        <div className="auth-header">
          <div className="logo">💠 NexGen Bank</div>
          <h1>Secure Login</h1>
          <p>Enter your credentials to access your account</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-box full-width">
            <label>Registered Mobile Number</label>
            <input 
              type="tel" 
              placeholder="Enter 10 digit number" 
              required 
              onChange={(e) => setCredentials({...credentials, mobile: e.target.value})} 
            />
          </div>

          <div className="input-box full-width">
            <label>Secure Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              required 
              onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
            />
          </div>

          <div className="login-options">
            <label><input type="checkbox" /> Remember me</label>
            <span>Forgot Password?</span>
          </div>

          <button type="submit" className="reg-btn" disabled={loading}>
            {loading ? "Authenticating..." : "Sign In Securely"}
          </button>
        </form>

        <p className="switch-auth">
          Don't have an account? <span onClick={() => navigate('/register')}>Create Account</span>
        </p>
      </div>
    </div>
  );
};

export default Login;