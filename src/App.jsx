import { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import './Auth.css';

function App() {
  const [isLogin, setIsLogin] = useState(false);

  // Logic to swap the view
  const toggleForm = () => {
    console.log("Switching to:", !isLogin ? "Login" : "Signup");
    setIsLogin(!isLogin);
  };

  return (
    <div className="main-container">
      <h1 className="main-heading">SkillSwap</h1>
      <div className="auth-wrapper">
        {isLogin ? (
          <Login onSwitch={toggleForm} />
        ) : (
          <Signup onSwitch={toggleForm} />
        )}
      </div>
    </div>
  );
}

export default App;