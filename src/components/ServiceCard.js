import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/site.css';


const ServiceCard = ({ service }) => {
    return (
        <div className="service-card">
            <div>
                <div className="icon" style={{marginBottom:12, fontSize:28}}>{service.icon || '🔧'}</div>
                <h3 className="title">{service.name}</h3>
                <p className="text-muted" style={{marginTop:8, marginBottom:12}}>{service.description}</p>
                <div className="meta">
                    <span className="price">${service.averagePrice}/hr</span>
                    <Link to={`/service/${service._id}`} className="btn btn-primary" style={{textDecoration:'none', padding:'8px 12px', borderRadius:8}}>
                        View
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;