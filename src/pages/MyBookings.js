import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/site.css';

const MyBookings = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [viewAs, setViewAs] = useState('customer'); // 'customer' or 'provider'
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, [user, viewAs]);

    const fetchBookings = async () => {
        try {
            const response = await axios.get(`/api/bookings/user/${user._id}?role=${viewAs}`);
            setBookings(response.data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateBookingStatus = async (bookingId, status) => {
        try {
            await axios.put(`/api/bookings/${bookingId}/status`, { status });
            fetchBookings(); // Refresh bookings
        } catch (error) {
            console.error('Error updating booking status:', error);
        }
    };

    const statusColors = {
        pending: 'bg-yellow-100 text-yellow-800',
        confirmed: 'bg-blue-100 text-blue-800',
        in_progress: 'bg-purple-100 text-purple-800',
        completed: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800'
    };

    if (loading) return <div>Loading...</div>;
 
    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title mb-4">My Bookings</h1>
                
                <div className="mb-4">
                    <div style={{display:'flex', gap:'0.5rem'}}>
                        <button onClick={() => setViewAs('customer')} className={`category-button ${viewAs === 'customer' ? 'is-active' : ''}`}>As Customer</button>
                        <button onClick={() => setViewAs('provider')} className={`category-button ${viewAs === 'provider' ? 'is-active' : ''}`}>As Provider</button>
                    </div>
                </div>
+
                <div style={{display:'grid', gap:'1rem'}}>
                    {bookings.length === 0 ? (
                        <div style={{textAlign:'center', padding:'3rem 0'}}>
                            <p className="text-muted">No bookings found as {viewAs === 'customer' ? 'customer' : 'provider'}</p>
                        </div>
                    ) : (
                        bookings.map((booking) => (
                            <div key={booking._id} className="booking-card">
                                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.5rem'}}>
                                    <div>
                                        <h3 className="card-title">{booking.service.subService}</h3>
                                        <p className="text-muted">{booking.service.description}</p>
                                    </div>
                                    <span className={`status-badge ${booking.status === 'completed' ? 'status-completed' : booking.status === 'pending' ? 'status-pending' : 'status-confirmed'}`}>
                                        {booking.status.replace('_', ' ').toUpperCase()}
                                    </span>
                                </div>
                                
                                <div className="grid-2" style={{marginBottom:'0.75rem'}}>
                                    <div>
                                        <p className="text-muted">Date & Time</p>
                                        <p>{new Date(booking.scheduledDate).toLocaleDateString()} at {booking.scheduledTime}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted">Price</p>
                                        <p style={{color:'#16a34a', fontWeight:700}}>${booking.service.agreedPrice}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted">{viewAs === 'customer' ? 'Service Provider' : 'Customer'}</p>
                                        <div style={{display:'flex', alignItems:'center', marginTop:'0.25rem'}}>
                                            <img src={viewAs === 'customer' ? booking.provider.profileImage : booking.customer.profileImage || '/default-avatar.png'} alt="profile" className="avatar" style={{width:32, height:32}} />
                                            <span style={{marginLeft:8}}>{viewAs === 'customer' ? booking.provider.name : booking.customer.name}</span>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-muted">Address</p>
                                        <p>{booking.address.street}, {booking.address.city}</p>
                                    </div>
                                </div>
                                
                                {/* Action Buttons */}
                                {viewAs === 'provider' && booking.status === 'pending' && (
                                    <div style={{display:'flex', gap:'0.5rem'}}>
                                        <button onClick={() => updateBookingStatus(booking._id, 'confirmed')} className="btn" style={{background:'#16a34a', color:'#fff'}}>Confirm Booking</button>
                                        <button onClick={() => updateBookingStatus(booking._id, 'cancelled')} className="btn" style={{background:'#dc2626', color:'#fff'}}>Decline</button>
                                    </div>
                                )}
                                
                                {viewAs === 'provider' && booking.status === 'confirmed' && (
                                    <button onClick={() => updateBookingStatus(booking._id, 'in_progress')} className="btn btn-primary">Start Service</button>
                                )}
                                
                                {viewAs === 'provider' && booking.status === 'in_progress' && (
                                    <button onClick={() => updateBookingStatus(booking._id, 'completed')} className="btn" style={{background:'#16a34a', color:'#fff'}}>Mark as Completed</button>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
 
export default MyBookings;