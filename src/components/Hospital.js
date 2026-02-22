import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Hospital() {
  const [stats, setStats] = useState({});
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, nursesRes] = await Promise.all([
        axios.get(`${API_URL}/analytics/dashboard`),
        axios.get(`${API_URL}/nurses`)
      ]);
      setStats(statsRes.data);
      
      const overworked = nursesRes.data.filter(n => n.current_hours_this_week > 35 || n.burnout_score > 0.7);
      setAlerts(overworked.map(n => ({ type: 'warning', message: `${n.name} - ${n.current_hours_this_week}hrs, Burnout: ${n.burnout_score}` })));
    } catch (err) {
      console.error(err);
      setStats({});
      setAlerts([]);
    }
  };

  return (
    <div>
      <div className="section">
        <h2>Hospital Overview</h2>
        <div className="dashboard">
          <div className="card">
            <h3>Bed Occupancy</h3>
            <div className="value">{stats.total_patients || 0}</div>
          </div>
          <div className="card">
            <h3>Staff Utilization</h3>
            <div className="value">{stats.avg_hours_per_nurse || 0}h</div>
          </div>
          <div className="card">
            <h3>Active Shifts</h3>
            <div className="value">{stats.scheduled_shifts || 0}</div>
          </div>
        </div>
      </div>
      <div className="section">
        <h2>Alerts & Notifications</h2>
        {alerts.length === 0 ? (
          <p>No alerts</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((a, i) => (
                <tr key={i}>
                  <td><span className="badge badge-high">{a.type}</span></td>
                  <td>{a.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Hospital;
