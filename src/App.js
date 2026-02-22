import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Nurses from './components/Nurses';
import Patients from './components/Patients';
import Scheduling from './components/Scheduling';
import Login from './components/Login';
import Signup from './components/Signup';
import './App.css';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [showSignup, setShowSignup] = useState(false);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (!user && !showSignup) {
    return <Login onLogin={handleLogin} onSignup={() => setShowSignup(true)} />;
  }

  if (showSignup) {
    return <Signup onSuccess={() => setShowSignup(false)} />;
  }

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h1>Nurse Load Management</h1>
          <div className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/nurses">Nurses</Link>
            <Link to="/patients">Patients</Link>
            <Link to="/scheduling">Scheduling</Link>
            <span style={{color: 'white', marginLeft: '20px'}}>{user?.name} ({user?.role})</span>
            <button onClick={logout} className="btn btn-primary">Logout</button>
          </div>
        </nav>
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/nurses" element={<Nurses />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/scheduling" element={<Scheduling />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
