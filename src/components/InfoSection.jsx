import React from "react";
import { Link } from "react-router-dom";

const InfoSection = () => {
    return (
        <div style={containerStyle}>
            {/* ১. প্রোডাক্ট রিভিউ কার্ড */}
            <div style={cardStyle} className="info-card">
                <h3 style={headingStyle}>
                    <Link to="/product-reviews" style={linkStyle}>Product Reviews →</Link>
                </h3>
                <p style={textStyle}>Best baby products and parenting essentials review.</p>
            </div>

            {/* ২. বেবি নেমস কার্ড */}
            <div style={cardStyle}>
                <h3 style={headingStyle}>
                    <Link to="/baby-names" style={linkStyle}>Baby Names →</Link>
                </h3>
                <p style={textStyle}>Find beautiful baby names with meaning and origin.</p>
            </div>

            {/* ৩. প্রেগন্যান্সি গাইড কার্ড */}
            <div style={cardStyle}>
                <h3 style={headingStyle}>
                    <Link to="/pregnancy-guide" style={linkStyle}>Pregnancy Weeks→</Link>
                </h3>
                <p style={textStyle}>Weekly pregnancy tips and baby development guide.</p>
            </div>

            {/* ৪. বেবি গ্রোথ কার্ড */}
            <div style={cardStyle}>
                <h3 style={headingStyle}>
                    <Link to="/baby-growth" style={linkStyle}>Baby Growth →</Link>
                </h3>
                <p style={textStyle}>Track your baby's growth and milestones.</p>
            </div>
        </div>
    );
};

// --- Responsive Styles ---

const containerStyle = {
    width: "90%",
    maxWidth: "1200px",
    margin: "-80px auto 50px auto", // Hero-র ওপর সুন্দরভাবে ভাসবে
    background: "#ffffff", // একদম সাদা ব্যাকগ্রাউন্ড দিলে মডার্ন লাগবে
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
    display: "grid",
    // ⬇️ এটিই মূল সমাধান: ছোট স্ক্রিনে অটোমেটিক কলাম কমবে
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    position: "relative",
    zIndex: 10,
    boxSizing: "border-box" // প্যাডিং যাতে উইডথ নষ্ট না করে
};

const cardStyle = {
    padding: "20px",
    borderRadius: "15px",
    backgroundColor: "#fff5f8", // হালকা গোলাপি আমেজ
    border: "1px solid #ffe4ed",
    textAlign: "left", // লেখা বাম দিক থেকে শুরু হবে
};
const headingStyle = {
    marginBottom: "12px",
    fontSize: "1.2rem",
};

const linkStyle = {
    color: "#b01273",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "0.2s"
};

const textStyle = {
    color: "#666",
    fontSize: "14px",
    lineHeight: "1.5"
};

export default InfoSection;