import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/site.css';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalBookings: 0,
        pendingBookings: 0,
        completedBookings: 0,
        totalEarnings: 0
    });
    const [recentBookings, setRecentBookings] = useState([]);

    useEffect(() => {
        if (user?._id) {
            fetchDashboardData();
        }
    }, [user]);

    const fetchDashboardData = async () => {
        try {
            // Fetch user bookings
            const bookingsResponse = await axios.get(`/api/bookings/user/${user._id}`);
            const bookings = bookingsResponse.data;
            
            // Calculate stats
            const totalBookings = bookings.length;
            const pendingBookings = bookings.filter(b => b.status === 'pending').length;
            const completedBookings = bookings.filter(b => b.status === 'completed').length;
            
            // Calculate earnings (if provider)
            let totalEarnings = 0;
            if (user.isServiceProvider) {
                const completedProviderBookings = bookings.filter(
                    b => b.provider._id === user._id && b.status === 'completed'
                );
                totalEarnings = completedProviderBookings.reduce(
                    (sum, booking) => sum + (booking.service.agreedPrice || 0), 0
                );
            }

            setStats({
                totalBookings,
                pendingBookings,
                completedBookings,
                totalEarnings
            });

            // Get recent bookings
            setRecentBookings(bookings.slice(0, 5));
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        }
    };

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">Dashboard</h1>
                
                <div className="card mb-6">
                    <h2 className="section-title">Welcome, {user?.name}!</h2>
                    <p className="text-muted">{user?.isServiceProvider ? 'You are registered as a service provider.' : 'You are registered as a customer.'}</p>
                </div>

                <div className="stats-grid mb-6">
                    <div className="stat-card">
                        <h3 className="text-muted">Total Bookings</h3>
                        <p className="page-title">{stats.totalBookings}</p>
                    </div>
                    <div className="stat-card">
                        <h3 className="text-muted">Pending</h3>
                        <p className="page-title" style={{color:'#ca8a04'}}>{stats.pendingBookings}</p>
                    </div>
                    <div className="stat-card">
                        <h3 className="text-muted">Completed</h3>
                        <p className="page-title" style={{color:'#16a34a'}}>{stats.completedBookings}</p>
                    </div>
                    {user?.isServiceProvider && (
                        <div className="stat-card">
                            <h3 className="text-muted">Total Earnings</h3>
                            <p className="page-title" style={{color:'#16a34a'}}>${stats.totalEarnings}</p>
                        </div>
                    )}
                </div>

                <div className="card">
                    <h2 className="section-title">Recent Bookings</h2>
                    {recentBookings.length === 0 ? <p className="text-muted">No recent bookings</p> : (
                        <div style={{display:'grid', gap:'1rem', marginTop:'1rem'}}>
                            {recentBookings.map((booking) => (
                                <div key={booking._id} className="booking-card">
                                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                                        <div>
                                            <h4 className="card-title">{booking.service.subService}</h4>
                                            <p className="text-muted">{booking.customer._id === user._id ? `Provider: ${booking.provider.name}` : `Customer: ${booking.customer.name}`}</p>
                                        </div>
                                        <div style={{textAlign:'right'}}>
                                            <p className="card-title">${booking.service.agreedPrice}</p>
                                            <span className={`status-badge ${booking.status === 'completed' ? 'status-completed' : booking.status === 'pending' ? 'status-pending' : 'status-confirmed'}`}>{booking.status.replace('_',' ').toUpperCase()}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;