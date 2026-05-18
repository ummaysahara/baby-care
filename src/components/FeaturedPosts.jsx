import React from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogData";

const FeaturedPosts = () => {
    return (
        <section style={{ padding: "4rem 2rem", backgroundColor: "#fff0f5" }}>
            {/* হেডিং সেকশন */}
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <h2 style={{
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                    color: "#FF1493",
                    margin: "0"
                }}>
                    Featured Articles
                </h2>
                <div style={{
                    width: "80px",
                    height: "4px",
                    backgroundColor: "#FF1493",
                    margin: "10px auto",
                    borderRadius: "2px"
                }}></div>
                <p style={{ color: "#666", marginTop: "10px" }}>Expert advice and guides for your baby's growth and health.</p>
            </div>

            {/* গ্রিড লেআউট - ৩টি কলাম */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "2.5rem",
                maxWidth: "1200px",
                margin: "0 auto"
            }}>
                {blogPosts.map(post => (
                    <div
                        key={post.id}
                        style={{
                            backgroundColor: "#fff",
                            borderRadius: "1.5rem",
                            boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                            transition: "transform 0.3s ease"
                        }}
                    >
                        {/* কার্ডের ইমেজ */}
                        <div style={{ height: "200px", overflow: "hidden" }}>
                            <img
                                src={post.image}
                                alt={post.title}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover"
                                }}
                            />
                        </div>

                        {/* কার্ডের কন্টেন্ট */}
                        <div style={{ padding: "1.5rem", flexGrow: "1", textAlign: "center" }}>
                            <span style={{
                                fontSize: "12px",
                                color: "#FF1493",
                                fontWeight: "bold",
                                textTransform: "uppercase",
                                letterSpacing: "1px"
                            }}>
                                {post.category}
                            </span>

                            <h3 style={{
                                fontWeight: "bold",
                                fontSize: "1.25rem",
                                margin: "10px 0",
                                color: "#333"
                            }}>
                                {post.title}
                            </h3>

                            <p style={{
                                color: "#666",
                                fontSize: "0.95rem",
                                lineHeight: "1.5",
                                marginBottom: "1.5rem"
                            }}>
                                {post.description}
                            </p>

                            {/* অ্যাকশন বাটন */}
                            <Link to={`/post/${post.id}`} style={{ textDecoration: "none" }}>
                                <button style={{
                                    width: "100%",
                                    padding: "0.8rem",
                                    backgroundColor: "#FF1493",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "0.8rem",
                                    cursor: "pointer",
                                    fontWeight: "bold",
                                    transition: "background 0.3s"
                                }}>
                                    Read Full Article
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedPosts;