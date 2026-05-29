import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { FaUsers, FaBed, FaCalendarCheck, FaMoneyBillWave } from 'react-icons/fa';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalBookings: 0,
    availableRooms: 0,
    revenue: 0,
    occupancy: 0
  });

  const bookingData = [
    { month: 'Jan', bookings: 45 },
    { month: 'Feb', bookings: 52 },
    { month: 'Mar', bookings: 48 },
    { month: 'Apr', bookings: 61 },
    { month: 'May', bookings: 73 },
    { month: 'Jun', bookings: 82 }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 225000 },
    { month: 'Feb', revenue: 260000 },
    { month: 'Mar', revenue: 240000 },
    { month: 'Apr', revenue: 305000 },
    { month: 'May', revenue: 365000 },
    { month: 'Jun', revenue: 410000 }
  ];

  useEffect(() => {
    // Fetch dashboard stats from API
    setStats({
      totalBookings: 156,
      availableRooms: 24,
      revenue: 1805000,
      occupancy: 78
    });
  }, []);

  const statCards = [
    { title: 'Total Bookings', value: stats.totalBookings, icon: <FaCalendarCheck />, color: '#3498db' },
    { title: 'Available Rooms', value: stats.availableRooms, icon: <FaBed />, color: '#2ecc71' },
    { title: 'Revenue (₹)', value: stats.revenue.toLocaleString(), icon: <FaMoneyBillWave />, color: '#e74c3c' },
    { title: 'Occupancy Rate', value: `${stats.occupancy}%`, icon: <FaUsers />, color: '#f39c12' }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.name}!</h1>
        <p>Here's what's happening with your resort today</p>
      </div>

      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderBottomColor: stat.color }}>
            <div className="stat-icon" style={{ backgroundColor: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-info">
              <h3>{stat.title}</h3>
              <p>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Monthly Bookings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bookingData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="bookings" fill="#3498db" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#e74c3c" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;