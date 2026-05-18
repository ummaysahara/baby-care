import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: '#333',
            color: '#fff',
            padding: '60px 20px 20px 20px',
            marginTop: '80px',
            borderRadius: '50px 50px 0 0'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '40px',
                justifyContent: 'space-between'
            }}>

                {/* ১. ব্র্যান্ড এবং ডেসক্রিপশন */}
                <div style={{ flex: '1 1 300px' }}>
                    <h2 style={{ color: '#FF1493', marginBottom: '20px' }}>BabyCare 👶</h2>
                    <p style={{ lineHeight: '1.8', opacity: '0.8', fontSize: '14px' }}>
                        Empowering parents with expert-backed advice, heartfelt stories, and a community that understands the beautiful chaos of raising a child.
                    </p>
                </div>

                {/* ২. কুইক লিঙ্কস */}
                <div style={{ flex: '1 1 200px' }}>
                    <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Quick Links</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={liStyle}><Link to="/" style={linkStyle}>Home</Link></li>
                        <li style={liStyle}><Link to="/blog" style={linkStyle}>Parenting Blog</Link></li>
                        <li style={liStyle}><Link to="/baby-names" style={linkStyle}>Baby Names</Link></li>
                        <li style={liStyle}><Link to="/about" style={linkStyle}>About Our Mission</Link></li>
                    </ul>
                </div>

                {/* ৩. কন্টাক্ট এবং সোশ্যাল */}
                <div style={{ flex: '1 1 200px' }}>
                    <h3 style={{ marginBottom: '20px', fontSize: '1.2rem' }}>Contact Us</h3>
                    <p style={{ fontSize: '14px', opacity: '0.8', marginBottom: '10px' }}>📧 hello@babycare.com</p>
                    <p style={{ fontSize: '14px', opacity: '0.8', marginBottom: '20px' }}>📍 Dhaka, Bangladesh</p>

                    <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                        <a href="#" style={socialIconStyle}>FB</a>
                        <a href="#" style={socialIconStyle}>IG</a>
                        <a href="#" style={socialIconStyle}>TW</a>
                        <a href="#" style={socialIconStyle}>YT</a>
                    </div>
                </div>
            </div>

            {/* কপিরাইট অংশ */}
            <div style={{
                textAlign: 'center',
                marginTop: '60px',
                paddingTop: '20px',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                fontSize: '13px',
                opacity: '0.6'
            }}>
                <p>&copy; 2026 BabyCare Blog. All rights reserved. | Designed with ❤️ for Parents</p>
            </div>
        </footer>
    );
};

// ইন্টারনাল স্টাইলস
const liStyle = {
    marginBottom: '12px'
};

const linkStyle = {
    textDecoration: 'none',
    color: '#fff',
    opacity: '0.8',
    fontSize: '14px',
    transition: '0.3s'
};

const socialIconStyle = {
    display: 'inline-block',
    width: '35px',
    height: '35px',
    backgroundColor: '#FF1493',
    color: '#fff',
    borderRadius: '50%',
    textAlign: 'center',
    lineHeight: '35px',
    fontSize: '12px',
    fontWeight: 'bold',
    textDecoration: 'none'
};

export default Footer;