import React, { useState } from 'react';
import baby from "./images/baby.jpg";
import Toddler from "./images/toddler.jpg";
import Teen from "./images/teen.jpg";

const ParentingTips = () => {
    // স্টেট ম্যানেজমেন্ট: ডিফল্টভাবে 'baby' কন্টেন্ট দেখাবে
    const [activeTab, setActiveTab] = useState('baby');

    // ডাটা অবজেক্ট: ইমেজ এবং বিস্তারিত কন্টেন্ট
    const tipsData = {
        baby: {
            title: "The Golden Year: Caring for your Newborn (0-12 Months)",
            desc: "The first year is a period of rapid brain development and physical growth. Your baby is learning to trust the world through your care.",
            fullDetails: "Building a secure attachment is your primary goal. This happens through responsive care—reacting to their cries, making eye contact, and skin-to-skin touch.",
            points: [
                "Feeding & Nutrition: Exclusive breastfeeding for 6 months, then introducing solids like mashed fruits and iron-rich cereals.",
                "Safe Sleep Environment: Always place baby on their back on a firm surface. Keep the crib free of pillows, blankets, and toys to reduce SIDS risk.",
                "Sensory Development: Spend time talking, singing, and reading. Even if they don't understand words, they are processing sounds and rhythms.",
                "Tummy Time: Start with 2-3 minutes a few times a day to strengthen neck and shoulder muscles, preventing flat head syndrome."
            ],
            image: baby
        },
        toddler: {
            title: "The Explorer Phase: Toddler Development (1-3 Years)",
            desc: "Toddlers are moving from total dependency to a desire for autonomy. This is the stage of 'I can do it myself!'",
            fullDetails: "Language skills are exploding now. Toddlers understand much more than they can say. Patience is key as they learn to navigate big emotions and social boundaries.",
            points: [
                "Emotional Regulation: 'Temper tantrums' are normal. They happen because toddlers have big feelings but lack the vocabulary to express them.",
                "Cognitive Play: Introduce puzzles, blocks, and imaginative play. This builds problem-solving skills and creativity.",
                "Healthy Boundaries: Set clear, consistent rules. Use 'Time-in' (sitting with the child) instead of 'Time-out' to teach emotional control.",
                "Socialization: Encourage sharing and turn-taking, but understand that parallel play (playing near each other) is common at this age."
            ],
            image: Toddler
        },
        teen: {
            title: "The Transition: Supporting Your Teenager (13-19 Years)",
            desc: "Teenage years involve significant hormonal changes and a push for identity. They are preparing to navigate the adult world.",
            fullDetails: "Your relationship changes from 'manager' to 'consultant.' They need to know you are a safe harbor even as they push for independence and privacy.",
            points: [
                "Open Communication: Practice active listening. Instead of lecturing, ask open-ended questions like 'How did that make you feel?'",
                "Digital Well-being: Establish a family media plan. Discuss the reality of social media vs. real life and the importance of privacy.",
                "Mental Health Awareness: Watch for drastic changes in sleep, appetite, or social withdrawal. High school stress is real; offer support, not just pressure.",
                "Autonomy & Responsibility: Give them choices and let them face natural consequences. This builds the resilience they need for adulthood."
            ],
            image: Teen
        }
    };

    const current = tipsData[activeTab];

    return (
        <section id='parenting' style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

                {/* হেডিং */}
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '2.2rem', color: '#FF1493', marginBottom: '10px' }}>Parenting Advice by Age</h2>
                    <p style={{ color: '#666' }}>Expert-driven advice to help you rock this gig of raising tiny humans.</p>
                </div>

                {/* বাটন গ্রুপ */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '40px' }}>
                    {['baby', 'toddler', 'teen'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                padding: '12px 30px',
                                borderRadius: '30px',
                                border: '2px solid #FF1493',
                                backgroundColor: activeTab === tab ? '#FF1493' : 'transparent',
                                color: activeTab === tab ? '#fff' : '#FF1493',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                textTransform: 'capitalize',
                                transition: '0.3s'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* কন্টেন্ট কার্ড */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '40px',
                    alignItems: 'center',
                    backgroundColor: '#FFF0F5',
                    padding: '40px',
                    borderRadius: '25px'
                }}>
                    {/* বাম পাশে ইমেজ */}
                    <div style={{ flex: '1 1 400px' }}>
                        <img
                            src={current.image}
                            alt={activeTab}
                            style={{ width: '100%', borderRadius: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
                        />
                    </div>

                    {/* ডান পাশে টেক্সট */}
                    <div style={{ flex: '1 1 400px' }}>
                        <h3 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '15px' }}>{current.title}</h3>
                        <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.6', marginBottom: '20px' }}>{current.desc}</p>

                        <ul style={{ paddingLeft: '20px' }}>
                            {current.points.map((point, index) => (
                                <li key={index} style={{ marginBottom: '10px', color: '#FF1493', fontWeight: '500' }}>
                                    <span style={{ color: '#444' }}>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ParentingTips;