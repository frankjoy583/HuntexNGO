import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/site.css';

const ServiceDetails = () => {
    const { id } = useParams();
    const [service, setService] = useState(null);
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchServiceDetails = useCallback(async () => {
        try {
            const response = await axios.get(`/api/services/providers/${id}`);
            setService(response.data.service);
            setProviders(response.data.providers);
        } catch (error) {
            console.error('Error fetching service details:', error);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchServiceDetails();
    }, [fetchServiceDetails]);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="page">
            <div className="container">
                <Link to="/services" className="text-muted mb-4 inline-block">
                    ← Back to Services
                </Link>
                
                <div className="card mb-6">
                    <h1 className="page-title">{service.name}</h1>
                    <p className="card-desc mb-4">{service.description}</p>
                    <div className="text-muted">
                        <span>⏱️ {service.duration}</span> · <span>💰 ${service.averagePrice}/hr</span>
                    </div>
                </div>

                <h2 className="section-title">Available Service Providers</h2>

                <div className="services-grid mt-4">
                    {providers.map((provider) => (
                        <div key={provider._id} className="provider-card">
                            <div style={{display:'flex', alignItems:'center', marginBottom:'0.5rem'}}>
                                <img src={provider.profileImage || '/default-avatar.png'} alt={provider.name} className="avatar" />
                                <div>
                                    <h3 className="card-title">{provider.name}</h3>
                                    <div className="text-muted">
                                        <span>★</span> <span style={{marginLeft:6}}>{provider.ratings.average.toFixed(1)}</span>
                                        <span className="text-muted" style={{marginLeft:8}}>({provider.ratings.count} reviews)</span>
                                    </div>
                                </div>
                            </div>
                            
                            {provider.services.map((serviceInfo, index) => (
                                <div key={index} style={{marginBottom:'0.5rem'}}>
                                    <p className="font-semibold">{serviceInfo.category}</p>
                                    <p className="text-muted">Experience: {serviceInfo.experience} years</p>
                                    <p className="price">${serviceInfo.hourlyRate}/hr</p>
                                </div>
                            ))}
                            
                            <Link to={`/book/${service._id}?provider=${provider._id}`} className="btn btn-primary btn-block" style={{marginTop:'0.75rem', display:'inline-block', textDecoration:'none'}}>Book Now</Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServiceDetails;