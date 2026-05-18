import React from 'react';
import { Link } from 'react-router-dom';
import LiftingHead from '../components/images/LiftingHead.jpg'
import Cooing from '../components/images/cooing.jpg'
import HandControl from '../components/images/HandControl.WEBP'
import MotorSkills from '../components/images/MotorSkills.jpg'
import ColorVision from '../components/images/FullColorVision.jpg'
import StartingSolids from '../components/images/StartingSolids.jpg'
import Babbling from '../components/images/babbling.jpg'
import Crawling from '../components/images/Crawling.jpg'
import Standing from '../components/images/Standing.jpg'
import WalkingSupport from '../components/images/WalkingSupport.AVIF'
import TurningPages from '../components/images/turningPges.jpg'
import Walking from '../components/images/Walking.jpg'

const BabyGrowth = () => {
    const growthData = [
        { month: 1, title: "Month 1: Newborn", focus: "Lifting Head", detail: "Baby starts to focus on faces and may lift their head briefly.", image: LiftingHead },

        { month: 2, title: "Month 2: First Smiles", focus: "Cooing", detail: "You'll see the first 'real' social smile! Baby starts making sounds.", image: Cooing },

        { month: 3, title: "Month 3: Reaching Out", focus: "Hand Control", detail: "Baby can now grab hair or clothes. They recognize your voice.", image: HandControl },

        { month: 4, title: "Month 4: Rolling Over", focus: "Motor Skills", detail: "Most babies start rolling from tummy to back. Teething may start.", image: MotorSkills },

        { month: 5, title: "Month 5: Colorful World", focus: "Full Color Vision", detail: "Vision is fully developed. Baby loves playing with textures.", image: ColorVision },

        { month: 6, title: "Month 6: Sitting Up", focus: "Starting Solids", detail: "Baby may sit with support. Time to introduce solid foods.", image: StartingSolids },

        { month: 7, title: "Month 7: Communication", focus: "Babbling", detail: "You'll hear 'ba-ba' or 'da-da'. They understand the word 'No'.", image: Babbling },

        { month: 8, title: "Month 8: On the Move", focus: "Crawling", detail: "Baby starts crawling or scooting and picks up small objects.", image: Crawling },

        { month: 9, title: "Month 9: Pulling Up", focus: "Standing", detail: "Baby starts pulling themselves up using furniture for support.", image: Standing },

        { month: 10, title: "Month 10: Cruising", focus: "Walking Support", detail: "Baby 'cruises' around by holding onto things and mimics gestures.", image: WalkingSupport },
        { month: 11, title: "Month 11: Independent", focus: "Turning Pages", detail: "Baby can point to objects and might stand alone briefly.", image: TurningPages },
        { month: 12, title: "Month 12: First Steps", focus: "Walking", detail: "Happy Birthday! Baby might take steps and say 1-2 words.", image: Walking }
    ];

    return (
        <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
            <Link to="/" style={{ color: "#FF69B4", textDecoration: "none", fontWeight: "bold" }}>← Back to Home</Link>

            <header style={{ textAlign: 'center', margin: '30px 0' }}>
                <h1 style={{ color: "#333", fontSize: "2.5rem" }}>Baby Growth: 1-12 Months</h1>
            </header>
            <p style={{ color: "#333", fontSize: "1.3rem" }}>It's amazing how fast babies grow. Curious to know what's next in your child's development and how you can best prepare? Check out our baby week-by-week and month-by-month guides to learn what physical and cognitive milestones may be around the corner, how you can tend to their age-specific needs and tips for navigating your new role as a parent.</p>
            {/* Grid Container - এখানে পরিবর্তন করা হয়েছে */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "25px"
            }}>
                {growthData.map((item) => (
                    <div key={item.month} style={{
                        backgroundColor: "#fffafb",
                        borderRadius: "15px",
                        padding: "20px",
                        border: "1px solid #ffe4ed",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                        textAlign: "center"
                    }}>
                        <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: "200px", height: "200px", borderRadius: "10%", objectFit: "cover", marginBottom: "15px", border: "3px solid #FF69B4" }}
                        />
                        <h3 style={{ color: "#333", marginBottom: "10px" }}>{item.title}</h3>
                        <p style={{ color: "#FF69B4", fontWeight: "bold", fontSize: "13px" }}>{item.focus}</p>
                        <p style={{ color: "#666", fontSize: "14px", marginTop: "10px", lineHeight: "1.5" }}>{item.detail}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BabyGrowth;