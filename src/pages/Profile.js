import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/site.css';

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        phoneNumber: user?.phoneNumber || '',
        email: user?.email || '',
        address: user?.address || {
            street: '',
            city: '',
            state: '',
            zipCode: ''
        }
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(`/api/users/${user._id}`, formData);
            updateUser(response.data.user);
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    if (!user) return <div>Loading...</div>;

    return (
        <div className="page">
            <div className="container container-narrow">
                <div className="profile-header">
                    <h1 className="page-title">My Profile</h1>
                    <button onClick={() => setIsEditing(!isEditing)} className="btn btn-primary">{isEditing ? 'Cancel' : 'Edit Profile'}</button>
                </div>

                <div className="card">
                    {!isEditing ? (
                        <div>
                            <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
                                <img src={user.profileImage || '/default-avatar.png'} alt={user.name} className="profile-avatar" />
                                <div>
                                    <h2 className="page-title">{user.name}</h2>
                                    <p className="text-muted">{user.isServiceProvider ? 'Service Provider' : 'Customer'}</p>
                                </div>
                            </div>

                            <div style={{display:'grid', gridTemplateColumns:'1fr', gap:'1rem', marginTop:'1rem'}}>
                                <div>
                                    <h3 className="text-muted">Contact Information</h3>
                                    <p className="mt-2">{user.phoneNumber || 'Not provided'}</p>
                                    <p>{user.email || 'Not provided'}</p>
                                </div>

                                {user.address && (
                                    <div>
                                        <h3 className="text-muted">Address</h3>
                                        <p className="mt-2">{user.address.street}</p>
                                        <p>{user.address.city}, {user.address.state} {user.address.zipCode}</p>
                                    </div>
                                )}

                                {user.isServiceProvider && user.services && (
                                    <div>
                                        <h3 className="text-muted">Services</h3>
                                        {user.services.map((service, index) => (
                                            <div key={index} style={{marginTop:'0.5rem', padding:'0.75rem', background:'#f3f4f6', borderRadius:6}}>
                                                <p style={{fontWeight:600, textTransform:'capitalize'}}>{service.category}</p>
                                                <p>Experience: {service.experience} years</p>
                                                <p>Rate: ${service.hourlyRate}/hr</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-muted">Rating</h3>
                                    <div style={{display:'flex', alignItems:'center', marginTop:'0.5rem'}}>
                                        <span style={{color:'#f59e0b'}}>★</span>
                                        <span style={{marginLeft:6, fontWeight:700}}>{user.ratings.average.toFixed(1)}</span>
                                        <span className="text-muted" style={{marginLeft:8}}>({user.ratings.count} reviews)</span>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-muted">Member Since</h3>
                                    <p className="mt-2">{new Date(user.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="form-card">
                            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
                                <div>
                                    <label>Full Name *</label>
                                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="input" />
                                </div>
                                <div>
                                    <label>Phone Number</label>
                                    <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="input" />
                                </div>
                                <div>
                                    <label>Email</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="input" />
                                </div>
                            </div>

                            <div style={{marginTop:'1rem'}}>
                                <h3 className="section-title">Address</h3>
                                <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginTop:'0.5rem'}}>
                                    <div style={{gridColumn:'1 / -1'}}>
                                        <label>Street Address</label>
                                        <input type="text" name="address.street" value={formData.address.street} onChange={handleChange} className="input" />
                                    </div>
                                    <div>
                                        <label>City</label>
                                        <input type="text" name="address.city" value={formData.address.city} onChange={handleChange} className="input" />
                                    </div>
                                    <div>
                                        <label>State</label>
                                        <input type="text" name="address.state" value={formData.address.state} onChange={handleChange} className="input" />
                                    </div>
                                    <div>
                                        <label>ZIP Code</label>
                                        <input type="text" name="address.zipCode" value={formData.address.zipCode} onChange={handleChange} className="input" />
                                    </div>
                                </div>
                            </div>

                            <div style={{display:'flex', justifyContent:'flex-end', gap:'1rem', marginTop:'1rem'}}>
                                <button type="button" onClick={() => setIsEditing(false)} className="btn" style={{border:'1px solid #e5e7eb'}}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Save Changes</button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;