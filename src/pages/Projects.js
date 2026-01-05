import React from 'react';
import '../styles/site.css';

const Projects = () => {
    const projects = [
        {
            title: 'Back-to-School Support',
            description: 'Provision of school bags, books, and uniforms to children from low-income families.',
            icon: '🎒',
        },
        {
            title: 'Community Health Screenings',
            description: 'Free health screening and basic medication for vulnerable communities.',
            icon: '🩺',
        },
        {
            title: 'Food Support Program',
            description: 'Monthly food packages for widows, orphans, and the elderly in selected communities.',
            icon: '🍲',
        },
    ];

    return (
        <div className="page">
            <div className="container" style={{ padding: '4rem 0' }}>
                <h1 className="page-title">Our Projects</h1>
                <p className="text-muted" style={{ maxWidth: 800, marginBottom: '2rem' }}>
                    Every donation you make helps us run impactful projects across communities.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
                    {projects.map((project) => (
                        <div key={project.title} className="card" style={{ padding: '2rem', borderRadius: '15px' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{project.icon}</div>
                            <h2 style={{ marginBottom: '.75rem' }}>{project.title}</h2>
                            <p className="text-muted" style={{ lineHeight: 1.6 }}>{project.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
