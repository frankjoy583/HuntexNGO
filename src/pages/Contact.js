import React from 'react';
import '../styles/site.css';

const Contact = () => {
    return (
        <div className="page">
            <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
                <h1 className="page-title">Contact Us</h1>
                <p className="text-muted" style={{ marginBottom: '2rem' }}>
                    Do you want to partner with us, volunteer, or learn more about our work?
                    Reach out and we will be glad to connect.
                </p>

                <div className="card" style={{ padding: '2rem', borderRadius: '15px', marginBottom: '2rem' }}>
                    <h2 style={{ marginBottom: '1rem' }}>Get in touch</h2>
                    <p className="text-muted">📧 info@huntexfoundation.org</p>
                    <p className="text-muted">📞 +233 24 000 0000</p>
                    <p className="text-muted">📍 Accra, Ghana</p>
                </div>

                <div className="card" style={{ padding: '2rem', borderRadius: '15px' }}>
                    <h2 style={{ marginBottom: '1rem' }}>Send us a message</h2>
                    <form>
                        <div style={{ marginBottom: '1rem' }}>
                            <label className="text-muted" style={{ display: 'block', marginBottom: '.5rem' }}>Your Name</label>
                            <input className="input" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label className="text-muted" style={{ display: 'block', marginBottom: '.5rem' }}>Email</label>
                            <input type="email" className="input" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label className="text-muted" style={{ display: 'block', marginBottom: '.5rem' }}>Message</label>
                            <textarea rows="4" className="input" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
                        </div>
                        <button type="button" className="btn btn-primary" style={{ background: '#059669', border: 'none', padding: '10px 20px', borderRadius: '8px' }}>
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
