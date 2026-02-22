import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Scheduling() {
  const [shifts, setShifts] = useState([]);
  const [nurses, setNurses] = useState([]);
  const [optimization, setOptimization] = useState(null);
  const [form, setForm] = useState({ nurse_id: '', shift_date: '', shift_type: 'morning', start_time: '08:00', end_time: '16:00', hours: 8 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [shiftsRes, nursesRes] = await Promise.all([
        axios.get(`${API_URL}/shifts`),
        axios.get(`${API_URL}/nurses`)
      ]);
      setShifts(shiftsRes.data);
      setNurses(nursesRes.data);
    } catch (err) {
      console.error(err);
      setShifts([]);
      setNurses([]);
    }
  };

  const handleOptimize = async () => {
    const res = await axios.get(`${API_URL}/workload/optimize`);
    setOptimization(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/shifts`, form);
    setForm({ nurse_id: '', shift_date: '', shift_type: 'morning', start_time: '08:00', end_time: '16:00', hours: 8 });
    fetchData();
  };

  return (
    <div>
      <div className="section">
        <h2>Workload Optimization</h2>
        <button onClick={handleOptimize} className="btn btn-success">Optimize Workload</button>
        {optimization && (
          <div style={{marginTop: '1rem'}}>
            <p><strong>Total Care Hours Needed:</strong> {optimization.total_care_hours}</p>
            <p><strong>Available Nurses:</strong> {optimization.available_nurses}</p>
            <h3>Recommendations:</h3>
            <table>
              <thead>
                <tr>
                  <th>Nurse</th>
                  <th>Recommended Patients</th>
                  <th>Remaining Hours</th>
                </tr>
              </thead>
              <tbody>
                {optimization.recommendations.map((r, i) => (
                  <tr key={i}>
                    <td>{r.nurse_name}</td>
                    <td>{r.recommended_patients}</td>
                    <td>{r.remaining_hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <div className="section">
        <h2>Create Shift</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nurse</label>
            <select value={form.nurse_id} onChange={(e) => setForm({...form, nurse_id: e.target.value})} required>
              <option value="">Select Nurse</option>
              {nurses.map(n => <option key={n.id} value={n.id}>{n.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={form.shift_date} onChange={(e) => setForm({...form, shift_date: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Shift Type</label>
            <select value={form.shift_type} onChange={(e) => setForm({...form, shift_type: e.target.value})}>
              <option value="morning">Morning</option>
              <option value="evening">Evening</option>
              <option value="night">Night</option>
            </select>
          </div>
          <div className="form-group">
            <label>Hours</label>
            <input type="number" value={form.hours} onChange={(e) => setForm({...form, hours: e.target.value})} required />
          </div>
          <button type="submit" className="btn btn-primary">Create Shift</button>
        </form>
      </div>
      <div className="section">
        <h2>Scheduled Shifts</h2>
        <table>
          <thead>
            <tr>
              <th>Nurse</th>
              <th>Date</th>
              <th>Type</th>
              <th>Hours</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {shifts.map(s => (
              <tr key={s.id}>
                <td>{s.nurse_name}</td>
                <td>{new Date(s.shift_date).toLocaleDateString()}</td>
                <td>{s.shift_type}</td>
                <td>{s.hours}</td>
                <td>{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Scheduling;
