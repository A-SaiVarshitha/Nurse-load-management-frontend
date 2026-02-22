import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Admin() {
  const [nurses, setNurses] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [nursesRes, patientsRes] = await Promise.all([
        axios.get(`${API_URL}/nurses`),
        axios.get(`${API_URL}/patients`)
      ]);
      setNurses(nursesRes.data);
      setPatients(patientsRes.data);
    } catch (err) {
      console.error(err);
      setNurses([]);
      setPatients([]);
    }
  };

  const resetWeeklyHours = async () => {
    for (const nurse of nurses) {
      await axios.put(`${API_URL}/nurses/${nurse.id}`, { 
        status: nurse.status, 
        burnout_score: 0,
        current_hours_this_week: 0 
      });
    }
    fetchData();
  };

  return (
    <div>
      <div className="section">
        <h2>Admin Controls</h2>
        <button onClick={resetWeeklyHours} className="btn btn-primary">Reset Weekly Hours</button>
      </div>
      <div className="section">
        <h2>System Statistics</h2>
        <table>
          <tbody>
            <tr>
              <td><strong>Total Nurses</strong></td>
              <td>{nurses.length}</td>
            </tr>
            <tr>
              <td><strong>Total Patients</strong></td>
              <td>{patients.length}</td>
            </tr>
            <tr>
              <td><strong>Avg Burnout Score</strong></td>
              <td>{(nurses.reduce((sum, n) => sum + parseFloat(n.burnout_score), 0) / nurses.length || 0).toFixed(2)}</td>
            </tr>
            <tr>
              <td><strong>Total Care Hours Required</strong></td>
              <td>{patients.reduce((sum, p) => sum + parseFloat(p.care_hours_required), 0).toFixed(1)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="section">
        <h2>Nurse Status Overview</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Hours</th>
              <th>Burnout</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {nurses.map(n => (
              <tr key={n.id}>
                <td>{n.name}</td>
                <td>{n.status}</td>
                <td>{n.current_hours_this_week}/{n.max_hours_per_week}</td>
                <td>{n.burnout_score}</td>
                <td>
                  <button className="btn btn-primary" onClick={() => axios.put(`${API_URL}/nurses/${n.id}`, { status: 'available', burnout_score: n.burnout_score }).then(fetchData)}>
                    Set Available
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Admin;
