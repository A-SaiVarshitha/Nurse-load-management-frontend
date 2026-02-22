import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name: '', acuity_level: 'medium', care_hours_required: 4 });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await axios.get(`${API_URL}/patients`);
      setPatients(res.data);
    } catch (err) {
      console.error(err);
      setPatients([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/patients`, form);
    setForm({ name: '', acuity_level: 'medium', care_hours_required: 4 });
    fetchPatients();
  };

  const dischargePatient = async (id) => {
    if (window.confirm('Are you sure you want to discharge this patient?')) {
      try {
        await axios.put(`${API_URL}/patients/${id}/discharge`);
        fetchPatients();
      } catch (err) {
        console.error('Error discharging patient:', err);
        alert('Failed to discharge patient');
      }
    }
  };

  return (
    <div>
      <div className="section">
        <h2>Add New Patient</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Acuity Level</label>
            <select value={form.acuity_level} onChange={(e) => setForm({...form, acuity_level: e.target.value})}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div className="form-group">
            <label>Care Hours Required</label>
            <input type="number" step="0.5" value={form.care_hours_required} onChange={(e) => setForm({...form, care_hours_required: e.target.value})} />
          </div>
          <button type="submit" className="btn btn-primary">Add Patient</button>
        </form>
      </div>
      <div className="section">
        <h2>Patients List</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Acuity Level</th>
              <th>Care Hours Required</th>
              <th>Admission Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td><span className={`badge badge-${p.acuity_level}`}>{p.acuity_level}</span></td>
                <td>{p.care_hours_required}</td>
                <td>{new Date(p.admission_date).toLocaleDateString()}</td>
                <td><span className="badge badge-low">{p.status}</span></td>
                <td>
                  <button onClick={() => dischargePatient(p.id)} className="btn btn-success">Discharge</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Patients;
