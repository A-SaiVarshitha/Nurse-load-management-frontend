import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Nurses() {
  const [nurses, setNurses] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', specialization: '', max_hours_per_week: 40 });

  useEffect(() => {
    fetchNurses();
  }, []);

  const fetchNurses = async () => {
    try {
      const res = await axios.get(`${API_URL}/nurses`);
      setNurses(res.data);
    } catch (err) {
      console.error(err);
      setNurses([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/nurses`, form);
    setForm({ name: '', email: '', specialization: '', max_hours_per_week: 40 });
    fetchNurses();
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API_URL}/nurses/${id}/status`, { status });
      fetchNurses();
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update nurse status');
    }
  };

  return (
    <div>
      <div className="section">
        <h2>Add New Nurse</h2>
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
            <label>Specialization</label>
            <input value={form.specialization} onChange={(e) => setForm({...form, specialization: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Max Hours/Week</label>
            <input type="number" value={form.max_hours_per_week} onChange={(e) => setForm({...form, max_hours_per_week: e.target.value})} />
          </div>
          <button type="submit" className="btn btn-primary">Add Nurse</button>
        </form>
      </div>
      <div className="section">
        <h2>Nurses List</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Hours This Week</th>
              <th>Max Hours</th>
              <th>Burnout Score</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {nurses.map(n => (
              <tr key={n.id}>
                <td>{n.name}</td>
                <td>{n.email}</td>
                <td>{n.specialization}</td>
                <td>{n.current_hours_this_week}</td>
                <td>{n.max_hours_per_week}</td>
                <td>{n.burnout_score}</td>
                <td><span className={`badge badge-${n.status === 'available' ? 'low' : n.status === 'on_shift' ? 'medium' : 'high'}`}>{n.status}</span></td>
                <td>
                  <select value={n.status} onChange={(e) => updateStatus(n.id, e.target.value)} className="status-select">
                    <option value="available">Available</option>
                    <option value="on_shift">On Shift</option>
                    <option value="off_duty">Off Duty</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Nurses;
