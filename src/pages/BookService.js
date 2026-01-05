import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/site.css';

const BookService = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    
    const [service, setService] = useState(null);
    const [provider, setProvider] = useState(null);
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        specialInstructions: '',
        agreedPrice: ''
    });

    // fetch helpers defined at component scope (no undefined reference)
    const fetchServiceDetails = async () => {
        try {
            const response = await axios.get(`/api/services/${serviceId}`);
            setService(response.data);
            setFormData(prev => ({
                ...prev,
                agreedPrice: response.data.averagePrice
            }));
        } catch (error) {
            console.error('Error fetching service:', error);
        }
    };

    const fetchProviderDetails = async (providerId) => {
        try {
            const response = await axios.get(`/api/users/${providerId}`);
            setProvider(response.data);
        } catch (error) {
            console.error('Error fetching provider:', error);
        }
    };

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const providerId = queryParams.get('provider');
        fetchServiceDetails();
        if (providerId) {
            fetchProviderDetails(providerId);
        }
    }, [serviceId, location.search]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const bookingData = {
                customer: user._id,
                provider: provider._id,
                service: {
                    category: service.category,
                    subService: service.name,
                    description: formData.specialInstructions,
                    estimatedHours: 2, // Default or calculate
                    agreedPrice: formData.agreedPrice
                },
                address: {
                    street: formData.address,
                    city: formData.city,
                    state: formData.state,
                    zipCode: formData.zipCode
                },
                scheduledDate: formData.date,
                scheduledTime: formData.time,
                payment: {
                    method: 'cash', // Default
                    amount: formData.agreedPrice
                }
            };

            await axios.post('/api/bookings/create', bookingData);
            navigate('/bookings');
        } catch (error) {
            console.error('Error creating booking:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="page">
            <div className="container container-narrow">
                <h1 className="page-title">Book Service</h1>
                
                <div className="card mb-6">
                     <h2 className="text-xl font-bold mb-4">Service Details</h2>
                     {service && (
                         <div>
+                            <p className="card-title">{service.name}</p>
+                            <p className="card-desc">{service.description}</p>
+                            <p className="price">${service.averagePrice}/hr</p>
                         </div>
                     )}
                     
                     {provider && (
                        <div className="mt-4">
+                            <h3 className="section-title">Provider</h3>
+                            <div className="provider-card" style={{display:'flex', alignItems:'center', marginTop:'0.5rem'}}>
+                                <img src={provider.profileImage || '/default-avatar.png'} alt={provider.name} className="avatar" />
+                                <div>
+                                    <p className="card-title">{provider.name}</p>
+                                    <div className="text-muted mt-2">
+                                        <span>★</span> {provider.ratings.average.toFixed(1)}
+                                    </div>
+                                </div>
+                            </div>
+                        </div>
                     )}
                </div>
+
+                <form onSubmit={handleSubmit} className="form-card">
+                    <h2 className="section-title mb-4">Booking Information</h2>
+                    
+                    <div className="form-row">
+                        <div>
+                            <label className="text-muted mb-2">Date</label>
+                            <input type="date" name="date" required value={formData.date} onChange={handleChange} className="input" />
+                        </div>
+                        <div>
+                            <label className="text-muted mb-2">Time</label>
+                            <input type="time" name="time" required value={formData.time} onChange={handleChange} className="input" />
+                        </div>
+                        <div style={{gridColumn: '1 / -1'}}>
+                            <label className="text-muted mb-2">Street Address</label>
+                            <input type="text" name="address" required value={formData.address} onChange={handleChange} className="input" />
+                        </div>
+                        <div>
+                            <label className="text-muted mb-2">City</label>
+                            <input type="text" name="city" required value={formData.city} onChange={handleChange} className="input" />
+                        </div>
+                        <div>
+                            <label className="text-muted mb-2">State</label>
+                            <input type="text" name="state" required value={formData.state} onChange={handleChange} className="input" />
+                        </div>
+                        <div>
+                            <label className="text-muted mb-2">ZIP Code</label>
+                            <input type="text" name="zipCode" required value={formData.zipCode} onChange={handleChange} className="input" />
+                        </div>
+                        <div style={{gridColumn: '1 / -1'}}>
+                            <label className="text-muted mb-2">Special Instructions</label>
+                            <textarea name="specialInstructions" value={formData.specialInstructions} onChange={handleChange} rows="4" className="textarea" />
+                        </div>
+                        <div>
+                            <label className="text-muted mb-2">Agreed Price ($)</label>
+                            <input type="number" name="agreedPrice" required min="0" step="0.01" value={formData.agreedPrice} onChange={handleChange} className="input" />
+                        </div>
+                    </div>
+                    
+                    <div className="mt-4">
+                        <button type="submit" className="btn btn-primary btn-block">Confirm Booking</button>
+                    </div>
+                </form>
             </div>
         </div>
     );
 };

export default BookService;