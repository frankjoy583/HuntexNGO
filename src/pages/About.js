import React from 'react';
import '../styles/site.css';

const About = () => {
    return (
        <div className="page">
            <div className="container" style={{ padding: '4rem 0' }}>
                <h1 className="page-title">About Huntex Foundation</h1>
                <p className="text-muted" style={{ maxWidth: 800, lineHeight: 1.7 }}>
                    Huntex Foundation is a non-profit organization dedicated to supporting vulnerable
                    children, families, and communities through education, healthcare, and basic needs
                    support. We believe that small, consistent acts of kindness can create lasting change.
                </p>
                <h2 style={{ marginTop: '3rem' }}>Our Mission</h2>
                <p className="text-muted" style={{ maxWidth: 800, lineHeight: 1.7 }}>
                    Our mission is to provide timely support to the needy through transparent
                    community-based projects, funded by generous individuals like you.
                </p>
                <h2 style={{ marginTop: '3rem' }}>Our Values</h2>
                <ul className="text-muted" style={{ maxWidth: 800, lineHeight: 1.8 }}>
                    <li>Transparency and accountability in all donations and projects.</li>
                    <li>Compassion for the most vulnerable in our communities.</li>
                    <li>Sustainable impact through education and empowerment.</li>
                </ul>
            </div>
        </div>
    );
};

export default About;
