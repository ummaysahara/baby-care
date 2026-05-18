import React from 'react';
import { Link } from 'react-router-dom'; // Link ইম্পোর্ট নিশ্চিত করুন

const ContactPage = () => {
    return (
        <div style={{ backgroundColor: '#fffafb', minHeight: '100vh', paddingBottom: '80px' }}>

            {/* --- Back to Home Link --- */}
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px' }}>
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
            </div>

            {/* ১. হেডার সেকশন */}
            <div style={{
                backgroundColor: '#FF1493',
                padding: '60px 20px',
                textAlign: 'center',
                color: '#fff',
                marginBottom: '60px',
                borderRadius: '0 0 50px 50px' // কোণাগুলো একটু গোল করে দেওয়া হয়েছে
            }}>
                <h1 style={{ fontSize: '3rem', margin: '0' }}>Get In Touch</h1>
                <p style={{ fontSize: '1.1rem', opacity: '0.9', marginTop: '10px' }}>We are here to support you on your parenting journey.</p>
            </div>

            <div style={{
                maxWidth: '1100px',
                margin: '0 auto',
                padding: '0 20px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '40px'
            }}>

                {/* ২. কন্টাক্ট ইনফরমেশন (বাম পাশ) */}
                <div style={{ flex: '1 1 350px', padding: '20px' }}>
                    <h2 style={{ color: '#333', fontSize: '2rem', marginBottom: '20px' }}>Contact Information</h2>
                    <p style={{ color: '#666', lineHeight: '1.8', marginBottom: '30px' }}>
                        Have a question about pregnancy, baby care, or want to share your story?
                        Feel free to reach out to us. Our team will get back to you as soon as possible.
                    </p>

                    <div style={{ marginBottom: '20px' }}>
                        <h4 style={{ color: '#FF1493', margin: '0 0 5px 0' }}>📍 Visit Us</h4>
                        <p style={{ margin: 0, color: '#444' }}>Dhaka, Bangladesh</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h4 style={{ color: '#FF1493', margin: '0 0 5px 0' }}>📧 Email Us</h4>
                        <p style={{ margin: 0, color: '#444' }}>support@babycare.com</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h4 style={{ color: '#FF1493', margin: '0 0 5px 0' }}>📞 Call Us</h4>
                        <p style={{ margin: 0, color: '#444' }}>+880 1234 567 890</p>
                    </div>
                </div>

                {/* ৩. কন্টাক্ট ফর্ম (ডান পাশ) */}
                <div style={{
                    flex: '1 1 500px',
                    backgroundColor: '#fff',
                    padding: '40px',
                    borderRadius: '30px',
                    boxShadow: '0 15px 40px rgba(0,0,0,0.05)'
                }}>
                    <form onSubmit={(e) => e.preventDefault()}>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={labelStyle}>Full Name</label>
                            <input type="text" placeholder="Your Name" style={inputStyle} />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={labelStyle}>Email Address</label>
                            <input type="email" placeholder="Your Email" style={inputStyle} />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={labelStyle}>Subject</label>
                            <select style={inputStyle}>
                                <option>General Inquiry</option>
                                <option>Pregnancy Questions</option>
                                <option>Baby Food Advice</option>
                                <option>Feedback</option>
                            </select>
                        </div>

                        <div style={{ marginBottom: '30px' }}>
                            <label style={labelStyle}>Message</label>
                            <textarea placeholder="How can we help you?" rows="5" style={inputStyle}></textarea>
                        </div>

                        <button style={{
                            width: '100%',
                            padding: '15px',
                            backgroundColor: '#FF1493',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '15px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            boxShadow: '0 5px 15px rgba(255, 20, 147, 0.3)',
                            transition: '0.3s'
                        }}
                            onMouseOver={(e) => e.target.style.backgroundColor = '#d11079'}
                            onMouseOut={(e) => e.target.style.backgroundColor = '#FF1493'}
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

// স্টাইল অবজেক্টগুলো আগের মতোই থাকবে
const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontWeight: 'bold',
    color: '#333',
    fontSize: '14px'
};

const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '10px',
    border: '1px solid #eee',
    outline: 'none',
    fontSize: '15px',
    boxSizing: 'border-box',
    backgroundColor: '#f9f9f9'
};

export default ContactPage;