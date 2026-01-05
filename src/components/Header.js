import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header
            className="card"
            style={{
                marginBottom: 0,
                borderRadius: 0,
                border: 'none',
                boxShadow: '0 2px 10px rgba(15, 23, 42, 0.06)',
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(10px)',
            }}
        >
            <div
                className="container"
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.75rem 0',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Link to="/" style={{ textDecoration: 'none' }}>
                        <h1
                            className="page-title"
                            style={{
                                margin: 0,
                                fontSize: '2rem',
                                color: '#059669',
                                fontWeight: '800',
                                letterSpacing: '0.03em',
                            }}
                        >
                            WorldPath Foundation
                        </h1>
                    </Link>
                </div>

                <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <Link
                        to="/projects"
                        className="text-muted"
                        style={{
                            textDecoration: 'none',
                            fontSize: '0.95rem',
                            fontWeight: 500,
                            color: '#4b5563',
                        }}
                    >
                        Our Projects
                    </Link>
                    <Link
                        to="/about"
                        className="text-muted"
                        style={{
                            textDecoration: 'none',
                            fontSize: '0.95rem',
                            fontWeight: 500,
                            color: '#4b5563',
                        }}
                    >
                        About Us
                    </Link>
                    <Link
                        to="/contact"
                        className="text-muted"
                        style={{
                            textDecoration: 'none',
                            fontSize: '0.95rem',
                            fontWeight: 500,
                            color: '#4b5563',
                        }}
                    >
                        Contact
                    </Link>
                    <a
                        href="#donate"
                        className="text-muted"
                        style={{
                            textDecoration: 'none',
                            fontWeight: 600,
                            padding: '0.5rem 1.1rem',
                            borderRadius: 9999,
                            background: '#059669',
                            color: '#ffffff',
                            boxShadow: '0 2px 6px rgba(5,150,105,0.3)',
                        }}
                    >
                        Donate
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
