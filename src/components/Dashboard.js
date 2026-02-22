import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const API_URL = 'http://localhost:5000/api';

function Dashboard() {
  const [metrics, setMetrics] = useState({});
  const [nurses, setNurses] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [metricsRes, nursesRes] = await Promise.all([
        axios.get(`${API_URL}/analytics/dashboard`),
        axios.get(`${API_URL}/nurses`)
      ]);
      setMetrics(metricsRes.data);
      setNurses(nursesRes.data);
    } catch (err) {
      console.error(err);
      setMetrics({});
      setNurses([]);
    }
  };

  const chartData = nurses.map(n => ({
    name: n.name.split(' ')[0],
    hours: parseFloat(n.current_hours_this_week),
    burnout: parseFloat(n.burnout_score) * 10
  }));

  return (
    <div>
      <h2>Dashboard Overview</h2>
      <div className="dashboard">
        <div className="card">
          <h3>Total Nurses</h3>
          <div className="value">{metrics.total_nurses || 0}</div>
        </div>
        <div className="card">
          <h3>Active Patients</h3>
          <div className="value">{metrics.total_patients || 0}</div>
        </div>
        <div className="card">
          <h3>Scheduled Shifts</h3>
          <div className="value">{metrics.scheduled_shifts || 0}</div>
        </div>
        <div className="card">
          <h3>Avg Hours/Nurse</h3>
          <div className="value">{metrics.avg_hours_per_nurse || 0}</div>
        </div>
      </div>
      <div className="section">
        <h2>Workload Distribution</h2>
        <BarChart width={800} height={300} data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="hours" fill="#3498db" name="Hours This Week" />
          <Bar dataKey="burnout" fill="#e74c3c" name="Burnout Score (x10)" />
        </BarChart>
      </div>
    </div>
  );
}

export default Dashboard;
