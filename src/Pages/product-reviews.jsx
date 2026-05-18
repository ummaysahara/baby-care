import React from 'react';
import { Link } from 'react-router-dom';
import OnesiesImg from '../components/images/cotton.avif';
import Blankets from '../components/images/blanket.jpg';
import Diapers from '../components/images/diaper.jpg';
import wipes from '../components/images/wipes.jpg';
import Feeding from '../components/images/178.jpg';
import Bathtub from '../components/images/bathtub.jpg';
import Cot from '../components/images/cot.jpg';
import Oil from '../components/images/1540.jpg';
import Clippers from '../components/images/nail-clipper.WEBP';
import Thermometer from '../components/images/thermometer.jpg';
import Nasal from '../components/images/nasal.jpg';
import Burp from '../components/images/burp.jpg';
import Monitor from '../components/images/monitor.jpg';
import Seat from '../components/images/seat.jpg';

const ProductReviews = () => {
    // ১৫টি প্রয়োজনীয় নবজাতকের প্রোডাক্টের লিস্ট
    const newbornEssentials = [
        // img: "/images/apnar-chobi.jpg" - এইভাবে পাথ দিতে হবে
        { id: 1, name: "Cotton Onesies", desc: "Breathable and soft cotton bodysuits for daily wear.", img: OnesiesImg },

        { id: 2, name: "Swaddle Blankets", desc: "Helps babies sleep better by mimicking the womb.", img: Blankets },

        { id: 3, name: "Baby Diapers", desc: "High-absorbency diapers to keep skin dry and rash-free.", img: Diapers },

        { id: 4, name: "Baby Wipes", desc: "Fragrance-free wipes for sensitive newborn skin.", img: wipes },

        { id: 5, name: "Feeding Bottles", desc: "Anti-colic bottles designed for easy transition.", img: Feeding },

        { id: 6, name: "Baby Bathtub", desc: "Ergonomic design for safe and comfortable bathing.", img: Bathtub },

        { id: 7, name: "Soft Washcloths", desc: "Gentle cloths for wiping face and cleaning during bath.", img: "/images/washcloths.jpg" },
        { id: 8, name: "Baby Lotion/Oil", desc: "Hydrates and protects delicate newborn skin.", img: Oil },

        { id: 9, name: "Nail Clippers", desc: "Specially designed small clippers for tiny nails.", img: Clippers },

        { id: 10, name: "Digital Thermometer", desc: "Essential for monitoring baby's health at home.", img: Thermometer },

        { id: 11, name: "Baby Crib/Cot", desc: "A safe and firm sleeping surface for newborns.", img: Cot },

        { id: 12, name: "Nasal Aspirator", desc: "Helps clear stuffy noses for better breathing.", img: Nasal },

        { id: 13, name: "Burp Cloths", desc: "Protects your clothes during feeding and burping.", img: Burp },

        { id: 14, name: "Baby Monitor", desc: "Allows you to watch or hear your baby from another room.", img: Monitor },
        { id: 15, name: "Infant Car Seat", desc: "Mandatory for safe travel with your newborn.", img: Seat }
    ];

    return (
        <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
            <Link to="/" style={{ color: "#FF69B4", textDecoration: "none", fontWeight: "bold" }}>← Back to Home</Link>

            <h1 style={{ textAlign: 'center', color: '#333', marginTop: '20px' }}>15 Must-Have Newborn Baby Essentials</h1>
            <p style={{ textAlign: 'center', color: '#777' }}>A complete shopping guide for new parents.</p>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "25px",
                marginTop: "40px"
            }}>
                {newbornEssentials.map(item => (
                    <div key={item.id} style={{
                        border: "1px solid #eee",
                        borderRadius: "12px",
                        overflow: "hidden",
                        backgroundColor: "#fff",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
                    }}>
                        {/* লোকাল ইমেজ রেন্ডার হচ্ছে এখানে */}
                        <img
                            src={item.img}
                            alt={item.name}
                            style={{ width: "100%", height: "220px", objectFit: "cover" }}
                            onError={(e) => { e.target.src = "https://via.placeholder.com/400x220?text=Image+Not+Found" }}
                        />
                        <div style={{ padding: "15px" }}>
                            <h3 style={{ margin: "0 0 10px 0", color: "#FF69B4" }}>{item.name}</h3>
                            <p style={{ fontSize: "14px", color: "#555" }}>{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductReviews;