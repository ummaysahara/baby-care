import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const BabyNames = () => {
    const [searchTerm, setSearchTerm] = useState("");

    // ৫০+ নামের তালিকা (Boy, Girl, Unisex মিক্সড)
    const allNames = [
        { name: "Aria", meaning: "Melody" }, { name: "Aiden", meaning: "Little fire" },
        { name: "Bella", meaning: "Beautiful" }, { name: "Benjamin", meaning: "Son of the right hand" },
        { name: "Caleb", meaning: "Devotion to God" }, { name: "Chloe", meaning: "Blooming" },
        { name: "Daniel", meaning: "God is my judge" }, { name: "Daisy", meaning: "Day's eye" },
        { name: "Ethan", meaning: "Strong, safe" }, { name: "Eva", meaning: "Life" },
        { name: "Felix", meaning: "Happy, lucky" }, { name: "Freya", meaning: "Noble woman" },
        { name: "Gabriel", meaning: "God is my strength" }, { name: "Grace", meaning: "Goodness" },
        { name: "Henry", meaning: "House ruler" }, { name: "Hazel", meaning: "The hazelnut tree" },
        { name: "Isaac", meaning: "Laughter" }, { name: "Ivy", meaning: "Faithfulness" },
        { name: "Jack", meaning: "God is gracious" }, { name: "Jade", meaning: "Stone of the side" },
        { name: "Kai", meaning: "Sea" }, { name: "Kira", meaning: "Sun" },
        { name: "Liam", meaning: "Strong-willed warrior" }, { name: "Luna", meaning: "Moon" },
        { name: "Mason", meaning: "Stone worker" }, { name: "Mia", meaning: "Mine or beloved" },
        { name: "Noah", meaning: "Rest or comfort" }, { name: "Nora", meaning: "Light" },
        { name: "Oliver", meaning: "Olive tree" }, { name: "Olivia", meaning: "Peace" },
        { name: "Parker", meaning: "Park keeper" }, { name: "Penelope", meaning: "Weaver" },
        { name: "Quinn", meaning: "Wise or counsel" }, { name: "Quentin", meaning: "The fifth" },
        { name: "Riley", meaning: "Valiant" }, { name: "Ruby", meaning: "Red gemstone" },
        { name: "Samuel", meaning: "God has heard" }, { name: "Sophia", meaning: "Wisdom" },
        { name: "Thomas", meaning: "Twin" }, { name: "Thea", meaning: "Goddess" },
        { name: "Uriel", meaning: "Angel of light" }, { name: "Uma", meaning: "Nation" },
        { name: "Victor", meaning: "Conqueror" }, { name: "Violet", meaning: "Purple flower" },
        { name: "Wyatt", meaning: "Brave in war" }, { name: "Willow", meaning: "Slender; graceful" },
        { name: "Xander", meaning: "Defender of men" }, { name: "Xenia", meaning: "Hospitality" },
        { name: "Yusuf", meaning: "God increases" }, { name: "Yara", meaning: "Small butterfly" },
        { name: "Zane", meaning: "God is gracious" }, { name: "Zoe", meaning: "Life" }
    ];

    // সার্চ অনুযায়ী নাম ফিল্টার করার লজিক
    const filteredNames = allNames.filter((item) =>
        item.name.toLowerCase().startsWith(searchTerm.toLowerCase())
    );

    return (
        <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto", textAlign: "center" }}>
            <Link to="/" style={{ color: "#FF69B4", textDecoration: "none", float: "left" }}>← Back to Home</Link>

            <div style={{ clear: "both", marginTop: "40px" }}>
                <h1 style={{ color: "#333" }}>Find the Perfect Baby Name</h1>
                <p style={{ color: "#777" }}>Type a letter to search from our list of {allNames.length} names.</p>

                {/* Search Input */}
                <input
                    type="text"
                    placeholder="Search by letter (e.g. A, B, C...)"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        padding: "15px",
                        width: "100%",
                        maxWidth: "400px",
                        borderRadius: "30px",
                        border: "2px solid #FF69B4",
                        fontSize: "16px",
                        outline: "none",
                        marginBottom: "40px",
                        marginTop: "20px"
                    }}
                />
            </div>

            {/* Names Display */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: "20px"
            }}>
                {filteredNames.length > 0 ? (
                    filteredNames.map((n, index) => (
                        <div key={index} style={{
                            padding: "20px",
                            backgroundColor: "#fffafb",
                            border: "1px solid #ffe4ed",
                            borderRadius: "15px",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
                        }}>
                            <h3 style={{ margin: "0", color: "#FF69B4" }}>{n.name}</h3>
                            <p style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>{n.meaning}</p>
                        </div>
                    ))
                ) : (
                    <p style={{ gridColumn: "1 / -1", color: "red" }}>No names found starting with "{searchTerm}"</p>
                )}
            </div>
        </div>
    );
};

export default BabyNames;