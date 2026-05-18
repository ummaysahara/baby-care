import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';

const BlogPage = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = ["All", ...new Set(blogPosts.map(post => post.category))];

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const featuredPost = filteredPosts[0];
    const regularPosts = filteredPosts.slice(1);

    return (
        <div style={{ backgroundColor: '#fffafb', minHeight: '100vh', paddingBottom: '50px' }}>

            {/* --- ১. নেভিগেশন বার (Back to Home Link) --- */}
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

            {/* --- ২. হেডার সেকশন --- */}
            <div style={{
                backgroundColor: '#FF1493',
                padding: '60px 20px',
                textAlign: 'center',
                color: '#fff',
                borderRadius: '0 0 50px 50px',
                marginBottom: '40px'
            }}>
                <h1 style={{ fontSize: '3rem', margin: '0', fontWeight: 'bold' }}>The BabyCare Blog</h1>
                <p style={{ fontSize: '1.1rem', opacity: '0.9', marginTop: '10px' }}>Expert parenting advice at your fingertips.</p>

                {/* সার্চ বার */}
                <div style={{ marginTop: '30px' }}>
                    <input
                        type="text"
                        placeholder="Search for articles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            padding: '15px 25px',
                            width: '100%',
                            maxWidth: '500px',
                            borderRadius: '50px',
                            border: 'none',
                            outline: 'none',
                            fontSize: '16px'
                        }}
                    />
                </div>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>

                {/* --- ৩. ক্যাটাগরি ফিল্টার --- */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            style={{
                                padding: '8px 20px',
                                borderRadius: '20px',
                                border: '2px solid #FF1493',
                                backgroundColor: selectedCategory === cat ? '#FF1493' : 'transparent',
                                color: selectedCategory === cat ? '#fff' : '#FF1493',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* --- ৪. ফিচারড পোস্ট --- */}
                {featuredPost ? (
                    <Link to={`/post/${featuredPost.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            backgroundColor: '#fff',
                            borderRadius: '25px',
                            overflow: 'hidden',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            marginBottom: '60px',
                            cursor: 'pointer'
                        }}>
                            <div style={{ flex: '1 1 500px', height: '400px' }}>
                                <img src={featuredPost.image} alt={featuredPost.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ flex: '1 1 400px', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <span style={{ color: '#FF1493', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '13px' }}>Featured Article</span>
                                <h2 style={{ fontSize: '2rem', margin: '15px 0', color: '#333' }}>{featuredPost.title}</h2>
                                <p style={{ color: '#666', lineHeight: '1.6' }}>{featuredPost.description}</p>
                                <span style={{ color: '#FF1493', fontWeight: 'bold', marginTop: '10px' }}>Continue Reading →</span>
                            </div>
                        </div>
                    </Link>
                ) : (
                    <div style={{ textAlign: 'center', padding: '50px' }}>
                        <h3>No articles found!</h3>
                    </div>
                )}

                {/* --- ৫. রেগুলার পোস্ট গ্রিড --- */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '30px'
                }}>
                    {regularPosts.map(post => (
                        <div key={post.id} style={{
                            backgroundColor: '#fff',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                            transition: '0.3s'
                        }}>
                            <img src={post.image} alt={post.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                            <div style={{ padding: '20px' }}>
                                <span style={{ color: '#FF1493', fontSize: '12px', fontWeight: 'bold' }}>{post.category}</span>
                                <h3 style={{ fontSize: '1.3rem', color: '#333', margin: '10px 0' }}>{post.title}</h3>
                                <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.5' }}>{post.description}</p>
                                <Link to={`/post/${post.id}`} style={{
                                    textDecoration: 'none',
                                    color: '#FF1493',
                                    fontWeight: 'bold',
                                    display: 'block',
                                    marginTop: '15px'
                                }}>
                                    Read Full Article
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* --- ৬. নিউজলেটার সেকশন --- */}
                <div style={{
                    marginTop: '80px',
                    backgroundColor: '#333',
                    borderRadius: '30px',
                    padding: '50px',
                    textAlign: 'center',
                    color: '#fff'
                }}>
                    <h2 style={{ fontSize: '2rem' }}>Stay Updated</h2>
                    <p style={{ opacity: '0.8', marginBottom: '25px' }}>Get the latest parenting tips directly to your email.</p>
                    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
                        <input
                            type="email"
                            placeholder="Your email address"
                            style={{ padding: '12px 20px', borderRadius: '30px', border: 'none', width: '250px', outline: 'none' }}
                        />
                        <button style={{
                            padding: '12px 30px',
                            borderRadius: '30px',
                            border: 'none',
                            backgroundColor: '#FF1493',
                            color: '#fff',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}>Join Us</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BlogPage;