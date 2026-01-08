import React from 'react';
import { Sun, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-secondary)', color: 'var(--color-white)', padding: '4rem 0 2rem' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>

                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <Sun color="var(--color-primary)" size={24} />
                            <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>SolarStore</span>
                        </div>
                        <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: '1.6' }}>
                            Empowering your future with sustainable energy solutions. Quality solar panels and batteries for every home.
                        </p>
                    </div>

                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Quick Links</h3>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '0.5rem' }}><a href="/" style={{ color: '#94A3B8' }}>Home</a></li>
                            <li style={{ marginBottom: '0.5rem' }}><a href="/shop" style={{ color: '#94A3B8' }}>Shop Products</a></li>
                            <li style={{ marginBottom: '0.5rem' }}><a href="/about" style={{ color: '#94A3B8' }}>About Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Products</h3>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '0.5rem' }}><a href="/shop?cat=panels" style={{ color: '#94A3B8' }}>Solar Panels</a></li>
                            <li style={{ marginBottom: '0.5rem' }}><a href="/shop?cat=batteries" style={{ color: '#94A3B8' }}>Batteries</a></li>
                            <li style={{ marginBottom: '0.5rem' }}><a href="/shop?cat=inverters" style={{ color: '#94A3B8' }}>Inverters</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Connect</h3>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Facebook size={20} color="#94A3B8" />
                            <Twitter size={20} color="#94A3B8" />
                            <Instagram size={20} color="#94A3B8" />
                        </div>
                    </div>

                </div>

                <div style={{ borderTop: '1px solid #334155', paddingTop: '2rem', textAlign: 'center', color: '#94A3B8', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} SolarStore. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
