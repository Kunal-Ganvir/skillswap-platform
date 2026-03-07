import React, { useState } from 'react';
import { auth } from './firebase'; // Ensure this import exists
import { createUserWithEmailAndPassword } from 'firebase/auth';
import './Auth.css';

const Signup = ({ onSwitch }) => {
  // 1. Define states to hold user input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  // 2. Logic to handle the Firebase registration
  const handleSignup = async (e) => {
    e.preventDefault(); // Prevents page reload
    setMessage('');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setMessage("✅ Success! Your account is ready.");
    } catch (error) {
      setMessage("❌ Error: " + error.message);
    }
  };

  return (
    <div className="auth-box">
      <h2>Create Account</h2>
      {/* 3. Connect the form to the logic */}
      <form onSubmit={handleSignup}>
        <input 
          type="text" 
          placeholder="Full Name" 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <input 
          type="email" 
          placeholder="Email" 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        {/* Change type to "submit" */}
        <button type="submit">Sign Up</button>
      </form>

      {message && <p className="feedback">{message}</p>}

      <p className="toggle-text">
        Already have an account? 
        <span className="link-style" onClick={onSwitch}> Login here</span>
      </p>
    </div>
  );
};

export default Signup;