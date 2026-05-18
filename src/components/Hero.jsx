import React from "react";
import heroImage from "./images/mommybaby.avif";

const Hero = () => {
    // ===== Main Section =====
    const heroSection = {
        width: "100%",
        minHeight: "clamp(60vh, 80vh, 90vh)", // mobile ছোট, desktop বড়
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",

        display: "flex",
        alignItems: "center",
    };

    // ===== Overlay =====
    const overlay = {
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        zIndex: 1,
    };

    // ===== Content Container =====
    const container = {
        width: "90%",
        maxWidth: "1200px",
        margin: "0 auto",
        position: "relative",
        zIndex: 2,

        display: "flex",
        justifyContent: "flex-start",
    };

    // ===== Hero Card =====
    const heroCard = {
        background: "#fff",
        padding: "clamp(20px, 5vw, 50px)", // responsive padding
        borderRadius: "20px",
        maxWidth: "clamp(280px, 50vw, 500px)", // mobile → desktop auto adjust
        boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
    };

    // ===== Title =====
    const titleStyle = {
        fontSize: "clamp(22px, 4vw, 42px)", // responsive font
        color: "#333",
        lineHeight: "1.3",
    };

    // ===== Text =====
    const textStyle = {
        color: "#555",
        margin: "clamp(10px, 2vw, 20px) 0",
        fontSize: "clamp(14px, 2vw, 18px)",
    };

    // ===== Button =====
    const buttonStyle = {
        padding: "clamp(10px, 2vw, 14px) clamp(20px, 4vw, 32px)",
        background: "#ff4fa3",
        color: "#fff",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        fontSize: "clamp(14px, 2vw, 16px)",
        fontWeight: "500",
        transition: "0.3s",
    };

    return (
        <section style={heroSection}>
            {/* overlay */}
            <div style={overlay}></div>

            {/* content */}
            <div style={container}>
                <div style={heroCard}>
                    <h1 style={titleStyle}>
                        Pregnancy & Baby Care Guide
                    </h1>

                    <p style={textStyle}>
                        Trusted tips for pregnancy, baby care and parenting.
                    </p>

                    <button style={buttonStyle}>
                        Explore Articles
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;