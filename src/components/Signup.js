import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Signup({ onSuccess }) {
  const [form, setForm] = useState({ email: '', password: '', name: '', role: 'hospital', hospital_name: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/auth/signup`, form);
      alert('Signup successful! Please login.');
      onSuccess();
    } catch (err) {
      alert('Signup failed: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select value={form.role} onChange={(e) => setForm({...form, role: e.target.value})}>
              <option value="hospital">Hospital</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {form.role === 'hospital' && (
            <div className="form-group">
              <label>Hospital Name</label>
              <input value={form.hospital_name} onChange={(e) => setForm({...form, hospital_name: e.target.value})} required />
            </div>
          )}
          <button type="submit" className="btn btn-primary">Sign Up</button>
          <button type="button" onClick={onSuccess} className="btn btn-success">Go to Login</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
