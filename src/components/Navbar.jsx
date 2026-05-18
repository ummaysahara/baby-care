import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav style={{
            display: "flex",
            justifyContent: "space-between", // এটি লোগোকে বামে এবং মেনুকে ডানে রাখবে
            alignItems: "center",
            padding: "0 6%", // ডানে-বামে একটু বেশি প্যাডিং (Margin-এর কাজ করবে)
            height: "80px",
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            zIndex: 10000,
            boxSizing: "border-box"
        }}>
            {/* ১. লোগো - এখানে মার্জিন দরকার নেই কারণ justifyContent কাজ করছে */}
            <div style={{
                fontWeight: "bold",
                fontSize: "1.6rem",
                color: "#FF1493",
                whiteSpace: "nowrap"
            }}>
                <Link to="/" style={{ textDecoration: 'none', color: '#FF1493' }}>
                    BabyCare <span style={{ fontSize: "1.2rem" }}>👶</span>
                </Link>
            </div>

            {/* ২. মোবাইল মেনু আইকন */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                style={{ cursor: "pointer", fontSize: "1.8rem", color: "#333" }}
                className="mobile-icon"
            >
                {isOpen ? "✖" : "☰"}
            </div>

            {/* ৩. মেনু লিস্ট - এখানে marginRight দিয়ে ডানে জায়গা বাড়ানো হয়েছে */}
            <ul style={{
                display: "flex",
                gap: "1.8rem", // মেনুগুলোর নিজেদের মধ্যে গ্যাপ
                listStyle: "none",
                margin: 0,
                padding: 0,
                alignItems: "center",
                justifyContent: "flex-end" // মেনুগুলোকে একদম ডান পাশে রাখবে
            }} className="nav-menu">
                <li><Link to="/" style={linkStyle}>Home</Link></li>
                <li><a href="/#Pregnancy" style={linkStyle}>Pregnancy</a></li>
                <li><a href="/#parenting" style={linkStyle}>Parenting</a></li>
                <li><a href="/#vaccine-guide" style={linkStyle}>VaccinationGuide</a></li>
                <li><Link to="/blog" style={linkStyle}>Blog</Link></li>
                <li><Link to="/about" style={linkStyle}>About</Link></li>
                <li>
                    <Link to="/contactPage" style={{
                        ...linkStyle,
                        backgroundColor: "#FF1493",
                        color: "#fff",
                        padding: "10px 22px",
                        borderRadius: "25px",
                        boxShadow: "0 4px 10px rgba(255, 20, 147, 0.3)"
                    }}>
                        Contact
                    </Link>
                </li>
            </ul>

            {/* রেসপন্সিভ এবং অ্যালাইনমেন্ট ফিক্স করার জন্য CSS */}
            <style>{`
                /* ডেক্সটপে মোবাইল আইকন লুকিয়ে রাখা */
                .mobile-icon {
                    display: none !important;
                }

                @media (max-width: 1050px) {
                    .nav-menu {
                        gap: 1rem !important; /* স্ক্রিন ছোট হলে গ্যাপ কমবে */
                    }
                }

                @media (max-width: 900px) {
                    .mobile-icon {
                        display: block !important;
                    }
                    .nav-menu {
                        display: ${isOpen ? "flex" : "none"} !important;
                        flex-direction: column;
                        position: absolute;
                        top: 80px;
                        left: 0;
                        width: 100%;
                        background: white;
                        padding: 30px 0;
                        box-shadow: 0 10px 20px rgba(0,0,0,0.1);
                        gap: 20px !important;
                        align-items: center !important;
                    }
                }
            `}</style>
        </nav>
    );
};

const linkStyle = {
    textDecoration: "none",
    color: "#444",
    fontWeight: "600",
    fontSize: "15px",
    transition: "0.3s ease",
};

export default Navbar;