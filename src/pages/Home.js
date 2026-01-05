import React, { useState, useEffect } from 'react';
import '../styles/site.css';
import api from '../api';
import saintSebas from '../Images/saint sebas.JPG';
import sebas from '../Images/sebas.JPG';
import amantena from '../Images/amantena.jpeg';
import member from '../Images/member.jpeg';
import yawkwei from '../Images/yawkwei.jpeg';
import yawkwe from '../Images/yawkwe.jpeg';
import yawkwa from '../Images/yawkwa.jpeg';
import yawk from '../Images/yawk.jpeg';
import care from '../Images/care.jpeg';
import care1 from '../Images/care1.jpeg';
import atunsu from '../Images/atunsu.jpeg';

const Home = () => {
    const [donationAmount, setDonationAmount] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [donorName, setDonorName] = useState('');
    const [showNameOnWall, setShowNameOnWall] = useState(true);
    const [testimonial, setTestimonial] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [recentDonations, setRecentDonations] = useState([]);

    useEffect(() => {
        const fetchDonations = async () => {
            try {
                const res = await api.get('/ngo/donations');
                if (res.data?.success) {
                    setRecentDonations(res.data.donations || []);
                }
            } catch (err) {
                console.error('Failed to load recent donations:', err.message);
            }
        };

        fetchDonations();
    }, []);

    const handleDonate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        
        try {
            // 1. Initiate payment via Hubtel
            const paymentResponse = await api.post('/payment/initiate', {
                amount: donationAmount,
                customerName: donorName,
                customerMsisdn: phoneNumber.startsWith('233') ? phoneNumber : `233${phoneNumber.substring(1)}`,
                description: 'NGO Donation to Huntex Foundation',
                channel: 'mtn-gh' // Defaulting to MTN for now, can be made selectable
            });

            if (paymentResponse.data.success) {
                const { transactionId } = paymentResponse.data.data;
                
                // 2. Record donation in our NGO database
                await api.post('/ngo/donate', {
                    amount: donationAmount,
                    donorPhone: phoneNumber,
                    donorName: donorName,
                    transactionId: transactionId,
                    showName: showNameOnWall,
                    testimonial,
                });

                setMessage('Please check your phone for the MoMo prompt to complete your donation. Thank you!');
            } else {
                setMessage('Failed to initiate payment. Please try again.');
            }
        } catch (error) {
            console.error('Donation error:', error);
            setMessage(error.response?.data?.message || 'Error processing donation. Please ensure your number is valid and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page">
            {/* Hero Section */}
            <div
                style={{
                    backgroundImage: `url(${member})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    color: '#fff',
                    textAlign: 'center',
                    position: 'relative',
                }}
            >
                <div
                    style={{
                        background: 'rgba(0, 0, 0, 0.45)',
                    }}
                >
                    <div className="container" style={{padding: '8rem 0', textShadow: '0 2px 6px rgba(0,0,0,0.7)'}}>
                    <h1 className="page-title" style={{color:'#fff', fontSize: '3.5rem', marginBottom: '1.5rem'}}>WorldPath Caretaking Foundation</h1>
                    <p style={{fontSize: '1.5rem', marginBottom: '2.5rem', maxWidth: '800px', margin: '0 auto 2.5rem', lineHeight: '1.6'}}>
                        Empowering communities through education, healthcare, and sustainable development. 
                        Your support can change lives.
                    </p>
                    <a href="#donate" className="btn btn-primary" style={{background:'#fff', color:'#059669', padding:'1rem 2rem', borderRadius: 30, textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem'}}>Donate Now</a>
                    </div>
                </div>
            </div>

            {/* Mission Section */}
            <div className="container" style={{padding: '5rem 0'}}>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem'}}>
                    <div className="card" style={{padding: '2.5rem', borderRadius: '15px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)'}}>
                        <div style={{fontSize: '3rem', marginBottom: '1.5rem'}}>📚</div>
                        <h2 style={{marginBottom: '1rem'}}>Education</h2>
                        <p className="text-muted" style={{lineHeight: '1.6'}}>Providing scholarships and learning materials to underprivileged children in rural communities.</p>
                    </div>
                    <div className="card" style={{padding: '2.5rem', borderRadius: '15px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)'}}>
                        <div style={{fontSize: '3rem', marginBottom: '1.5rem'}}>🏥</div>
                        <h2 style={{marginBottom: '1rem'}}>Healthcare</h2>
                        <p className="text-muted" style={{lineHeight: '1.6'}}>Supporting rural clinics with medical supplies and facilitating free health screening programs.</p>
                    </div>
                    <div className="card" style={{padding: '2.5rem', borderRadius: '15px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)'}}>
                        <div style={{fontSize: '3rem', marginBottom: '1.5rem'}}>💧</div>
                        <h2 style={{marginBottom: '1rem'}}>Clean Water</h2>
                        <p className="text-muted" style={{lineHeight: '1.6'}}>Building boreholes and water purification systems to ensure access to safe drinking water.</p>
                    </div>
                </div>

                {/* Upcoming project that needs support */}
                <div style={{marginTop: '4rem'}}>
                    <h2 style={{marginBottom: '1rem'}}>Upcoming Project That Needs Support</h2>
                    <p className="text-muted" style={{marginBottom: '1.5rem', maxWidth: 720}}>
                        Help us complete essential work at Saint Sebas so more children can learn, grow,
                        and stay safe in a better environment.
                    </p>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        <div className="card" style={{padding: 0, overflow: 'hidden'}}>
                            <img
                                src={saintSebas}
                                alt="Saint Sebas project view"
                                style={{width: '100%', height: 320, objectFit: 'cover'}}
                            />
                        </div>
                        <div className="card" style={{padding: 0, overflow: 'hidden'}}>
                            <img
                                src={sebas}
                                alt="Students at Saint Sebas"
                                style={{width: '100%', height: 320, objectFit: 'cover'}}
                            />
                        </div>
                    </div>
                </div>

                {/* Our Supports - Group 1: Yawkwei Caring Home & Care */}
                <div style={{marginTop: '3rem'}}>
                    <h2 style={{marginBottom: '1rem'}}>Our Supports</h2>
                    <p className="text-muted" style={{marginBottom: '1.5rem', maxWidth: 640}}>
                        Collaboration with Care helps to give drinks, water, and financial support to Yawkwei Caring Home.
                    </p>
                    <div className="image-strip">
                        <div className="image-strip-track">
                            {[yawkwei, yawkwe, yawkwa, yawk, care, care1, yawkwei, yawkwe, yawkwa, yawk, care, care1].map((imgSrc, idx) => (
                                <div key={`yawk-${idx}`} className="card image-strip-item" style={{padding: 0, overflow: 'hidden'}}>
                                    <img
                                        src={imgSrc}
                                        alt="Support at Yawkwei Caring Home"
                                        style={{width: '160%', height: 350, objectFit: 'cover'}}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className="text-muted" style={{marginTop: '0.75rem', fontSize: '.9rem'}}>
                        Collaboration with Care helps to give drinks, water, and money to Yawkwei Caring Home.
                    </p>
                </div>

                {/* Our Supports - Group 2: Atunsu & Amantena Basic School */}
                <div style={{marginTop: '3rem'}}>
                    <h2 style={{marginBottom: '1rem'}}>School Outreach</h2>
                    <p className="text-muted" style={{marginBottom: '1.5rem', maxWidth: 640}}>
                        Supporting children at Atunsu and Amantena Basic School through visits, supplies, and encouragement.
                    </p>
                    <div className="image-strip">
                        <div className="image-strip-track">
                            {[atunsu, amantena, atunsu, amantena].map((imgSrc, idx) => (
                                <div key={`school-${idx}`} className="card image-strip-item" style={{padding: 0, overflow: 'hidden'}}>
                                    <img
                                        src={imgSrc}
                                        alt="A visit to Atunsu and Amantena Basic School"
                                        style={{width: '100%', height: 350, objectFit: 'cover'}}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className="text-muted" style={{marginTop: '0.75rem', fontSize: '.9rem'}}>
                        A visit to Amantena Basic School and Atunsu community.
                    </p>
                </div>
            </div>

            {/* Donation Section */}
            <div id="donate" style={{background: '#f9fafb', padding: '6rem 0'}}>
                <div className="container">
                    <div style={{maxWidth: '600px', margin: '0 auto', background: '#fff', padding: '3rem', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', marginBottom: '3rem'}}>
                        <h2 style={{textAlign: 'center', marginBottom: '2rem', fontSize: '2rem'}}>Support Our Cause</h2>
                        <form onSubmit={handleDonate}>
                            <div style={{marginBottom: '1.5rem'}}>
                                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>Full Name</label>
                                <input 
                                    type="text" 
                                    className="input" 
                                    placeholder="Enter your name" 
                                    value={donorName}
                                    onChange={(e) => setDonorName(e.target.value)}
                                    required
                                    style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}}
                                />
                            </div>
                            <div style={{marginBottom: '1.5rem'}}>
                                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>Donation Amount (GHS)</label>
                                <input 
                                    type="number" 
                                    className="input" 
                                    placeholder="Enter amount" 
                                    value={donationAmount}
                                    onChange={(e) => setDonationAmount(e.target.value)}
                                    required
                                    style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}}
                                />
                            </div>
                            <div style={{marginBottom: '2rem'}}>
                                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>Mobile Money Number</label>
                                <input 
                                    type="tel" 
                                    className="input" 
                                    placeholder="024XXXXXXX" 
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    required
                                    style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd'}}
                                />
                            </div>
                            <div style={{marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '.5rem'}}>
                                <input
                                    id="show-name"
                                    type="checkbox"
                                    checked={showNameOnWall}
                                    onChange={(e) => setShowNameOnWall(e.target.checked)}
                                />
                                <label htmlFor="show-name" className="text-muted" style={{fontSize: '.9rem'}}>
                                    Show my name on the supporter wall
                                </label>
                            </div>
                            <div style={{marginBottom: '2rem'}}>
                                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '600'}}>
                                    Short message (optional)
                                </label>
                                <textarea
                                    rows="3"
                                    className="input"
                                    placeholder="Share a word of encouragement"
                                    value={testimonial}
                                    onChange={(e) => setTestimonial(e.target.value)}
                                    style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', resize: 'vertical'}}
                                />
                            </div>
                            <button 
                                type="submit" 
                                className="btn btn-primary btn-block" 
                                disabled={loading}
                                style={{background: '#059669', border: 'none', padding: '15px', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem'}}
                            >
                                {loading ? 'Processing...' : 'Donate via MoMo'}
                            </button>
                        </form>
                        {message && (
                            <div style={{marginTop: '1.5rem', padding: '1rem', borderRadius: '8px', background: message.includes('Error') ? '#fee2e2' : '#d1fae5', color: message.includes('Error') ? '#b91c1c' : '#065f46', textAlign: 'center'}}>
                                {message}
                            </div>
                        )}
                        <p style={{marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: '#6b7280'}}>
                            Secure payment powered by Huntex Pay
                        </p>
                    </div>

                    {recentDonations.length > 0 && (
                        <div style={{maxWidth: '800px', margin: '0 auto'}}>
                            <h3 style={{marginBottom: '1.5rem', textAlign: 'center'}}>Donor Wall</h3>
                            <div
                                style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    overflowX: 'auto',
                                    paddingBottom: '.5rem',
                                }}
                            >
                                {recentDonations
                                    .filter((don) => don.showName || don.testimonial)
                                    .map((don) => {
                                        const label = don.showName && don.donorName
                                            ? don.donorName
                                            : 'Anonymous supporter';
                                        const amountText = `GHS ${Number(don.amount || 0).toFixed(2)}`;
                                        const shortTestimonial = (don.testimonial || '').length > 120
                                            ? `${don.testimonial.slice(0, 117)}...`
                                            : don.testimonial;

                                        return (
                                            <div
                                                key={don._id}
                                                className="card"
                                                style={{
                                                    minWidth: '220px',
                                                    maxWidth: '260px',
                                                    padding: '1.25rem',
                                                    borderRadius: '12px',
                                                }}
                                            >
                                                <p style={{ fontWeight: 600, marginBottom: '.25rem' }}>{label}</p>
                                                <p
                                                    style={{
                                                        marginBottom: '.25rem',
                                                        color: '#059669',
                                                        fontWeight: 'bold',
                                                        fontSize: '.9rem',
                                                    }}
                                                >
                                                    {amountText}
                                                </p>
                                                {shortTestimonial && (
                                                    <p
                                                        className="text-muted"
                                                        style={{ fontSize: '.85rem', lineHeight: 1.5, marginTop: '.5rem' }}
                                                    >
                                                        “{shortTestimonial}”
                                                    </p>
                                                )}
                                            </div>
                                        );
                                    })}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer */}
            <footer style={{background: '#111827', color: '#fff', padding: '4rem 0'}}>
                <div className="container">
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem'}}>
                        <div>
                            <h3 style={{color: '#fff', marginBottom: '1.5rem'}}>WorldPath Caretaking Foundation</h3>
                            <p style={{color: '#9ca3af', lineHeight: '1.6'}}>Making the world a better place, one community at a time.</p>
                        </div>
                        <div>
                            <h4 style={{color: '#fff', marginBottom: '1.5rem'}}>Quick Links</h4>
                            <ul style={{listStyle: 'none', padding: 0}}>
                                <li style={{marginBottom: '0.8rem'}}><a href="#" style={{color: '#9ca3af', textDecoration: 'none'}}>About Us</a></li>
                                <li style={{marginBottom: '0.8rem'}}><a href="#" style={{color: '#9ca3af', textDecoration: 'none'}}>Our Projects</a></li>
                                <li style={{marginBottom: '0.8rem'}}><a href="#" style={{color: '#9ca3af', textDecoration: 'none'}}>Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{color: '#fff', marginBottom: '1.5rem'}}>Contact Us</h4>
                            <p style={{color: '#9ca3af', marginBottom: '0.5rem'}}>📧 info@WorldPathfoundation.org</p>
                            <p style={{color: '#9ca3af'}}>📞 +233 53 090 1898</p>
                        </div>
                    </div>
                    <div style={{marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #374151', textAlign: 'center', color: '#6b7280'}}>
                        <p>&copy; {new Date().getFullYear()} WorldPath Foundation. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
