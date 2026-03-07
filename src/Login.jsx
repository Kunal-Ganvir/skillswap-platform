import React, { useState } from 'react';
import { auth } from './firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import './Auth.css';

const Login = ({ onSwitch }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault(); // This stops the page from refreshing
    console.log("Login button clicked for:", email); 
    setMessage('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setMessage("✅ Welcome back to SkillSwap!");
    } catch (error) {
      console.error("Firebase Login Error:", error.code);
      setMessage("❌ Login Failed: " + error.message);
    }
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="Email Address" 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit">Login</button>
      </form>

      {message && <p className="feedback">{message}</p>}

      <p className="toggle-text">
        New to SkillSwap? 
        <span className="link-style" onClick={onSwitch}> Create an account</span>
      </p>
    </div>
  );
};

export default Login;