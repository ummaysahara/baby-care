import React from 'react';
import motherBabyImg from '../components/images/about.jpg';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div style={{ backgroundColor: '#fff', color: '#333', lineHeight: '1.8' }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link to="/" style={{
                    textDecoration: 'none',
                    color: '#FF1493',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                }}>
                    🏠 Back to Home
                </Link>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <Link to="/baby-names" style={{ textDecoration: 'none', color: '#666', fontSize: '14px' }}>Baby Names</Link>
                    <Link to="/about" style={{ textDecoration: 'none', color: '#666', fontSize: '14px' }}>About Us</Link>
                </div>
            </div>
            {/* ১. হিরো সেকশন */}
            <section style={{
                backgroundColor: '#FFF0F5',
                padding: '80px 20px',
                textAlign: 'center'
            }}>
                <h1 style={{ fontSize: '3rem', color: '#FF1493', marginBottom: '20px' }}>Our Mission & Story</h1>
                <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', color: '#555' }}>
                    Empowering parents with expert-backed advice, heartfelt stories, and a community that understands the beautiful chaos of raising a child.
                </p>
            </section>

            {/* ২. আমাদের লক্ষ্য (Core Values) */}
            <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center' }}>
                    <div style={{ flex: '1 1 500px' }}>
                        <img
                            src={motherBabyImg}
                            alt="Mother and baby"
                            style={{ width: '100%', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                        />
                    </div>
                    <div style={{ flex: '1 1 500px' }}>
                        <h2 style={{ color: '#FF1493', fontSize: '2rem', marginBottom: '20px' }}>Why We Started BabyCare Blog</h2>
                        <p>
                            Parenting doesn't come with a manual. We started this journey in 2026 with a simple goal: to provide a one-stop platform where new parents can find medical-grade information and practical everyday tips.
                        </p>
                        <p style={{ marginTop: '15px' }}>
                            Whether you're looking for the perfect baby name, trying to understand a midnight cry, or searching for the best gear, we're here to guide you every step of the way.
                        </p>
                    </div>
                </div>
            </section>

            {/* ৩. আমরা কী কী দিচ্ছি (What We Offer) */}
            <section style={{ backgroundColor: '#f9f9f9', padding: '80px 20px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '50px', fontSize: '2rem' }}>What You'll Find Here</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                        <div style={cardStyle}>
                            <h3 style={{ color: '#FF1493' }}>Expert Advice</h3>
                            <p>Current medical guidelines for baby health and postpartum recovery.</p>
                        </div>
                        <div style={cardStyle}>
                            <h3 style={{ color: '#FF1493' }}>Product Reviews</h3>
                            <p>Unbiased reviews of the best baby essentials in the market.</p>
                        </div>
                        <div style={cardStyle}>
                            <h3 style={{ color: '#FF1493' }}>Parenting Tools</h3>
                            <p>Interactive tools like Baby Name finders and growth trackers.</p>
                        </div>
                        <div style={cardStyle}>
                            <h3 style={{ color: '#FF1493' }}>Community</h3>
                            <p>A safe space for moms and dads to share their experiences.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ৪. কল টু অ্যাকশন (CTA) */}
            <section style={{ padding: '80px 20px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Ready to start your journey?</h2>
                <button style={{
                    padding: '15px 40px',
                    fontSize: '1.1rem',
                    backgroundColor: '#FF1493',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}>Explore Our Articles</button>
            </section>
        </div>
    );
};

const cardStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '20px',
    boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
    transition: '0.3s'
};

export default About;