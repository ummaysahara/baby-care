import React, { useState } from 'react';

const QuickCareSections = () => {
    const [selectedDetail, setSelectedDetail] = useState(null);

    const careData = [
        {
            id: 1,
            title: "Mom Health Tips",
            icon: "🤰",
            color: "#FFFAF0",
            shortDesc: "Essential self-care routines for physical and mental well-being during and after pregnancy.",
            details: `1. Adequate Rest: Ensure at least 8 hours of night sleep and a 1-2 hour nap during the day.
            2. Physical Activity: Engage in light exercises like prenatal yoga or walking for 20 minutes daily (consult your doctor first).
            3. Mental Wellness: Stay stress-free by reading books or listening to soothing music. 
            4. Postpartum Care: Watch for signs of postpartum blues and don't hesitate to seek support from family or professionals.
            5. Hydration: Drink at least 3 liters of water daily to maintain amniotic fluid levels.`
        },
        {
            id: 2,
            title: "Pregnancy Food Chart",
            icon: "🍱",
            color: "#F0FFF0",
            shortDesc: "A comprehensive nutritional guide for a healthy mother and a growing baby.",
            details: `1. Calcium & Protein: Consume milk, eggs, lentils, and lean meat daily for the baby's bone and muscle development.
            2. Iron & Folic Acid: Include dark leafy greens (spinach, kale) and beans to prevent anemia.
            3. Essential Fruits: Eat Vitamin C-rich fruits like oranges, guavas, and amla for better immunity.
            4. Foods to Avoid: Strictly avoid raw papaya, pineapple, excessive caffeine, and unpasteurized dairy.
            5. Small Meals: Eat small, frequent meals throughout the day to manage morning sickness and heartburn.`
        },
        {
            id: 3,
            title: "Doctor's Advice",
            icon: "👨‍⚕️",
            color: "#F0F8FF",
            shortDesc: "Expert guidance on checkups, vaccinations, and recognizing emergency warning signs.",
            details: `1. Regular Checkups: Schedule at least 4-8 antenatal visits with your obstetrician.
            2. Vaccinations: Ensure you receive the Tetanus (TT) vaccine and other shots as prescribed.
            3. Danger Signs: Seek immediate medical help if you experience vaginal bleeding, severe headaches, blurred vision, or decreased fetal movement.
            4. Supplements: Take your Iron, Calcium, and Folic Acid supplements regularly as directed by your physician.
            5. Medication Safety: Never take antibiotics or painkillers without consulting your doctor first.`
        },
        {
            id: 4,
            title: "Delivery Preparation",
            icon: "👜",
            color: "#FFF0F5",
            shortDesc: "A checklist for hospital bags and essential preparations for the big day.",
            details: `1. Hospital Bag (For Mom): Pack comfortable cotton clothes, maternity pads, towels, toiletries, and slippers.
            2. For the Baby: Include soft cotton onesies, diapers, receiving blankets, and mittens/socks.
            3. Documentation: Organize all ultrasound reports, prescriptions, ID cards, and insurance papers in a single file.
            4. Emergency Plan: Arrange for transport and keep the contact details of at least two potential blood donors ready.
            5. Birth Plan: Discuss your preferred delivery method and hospital choice with your partner and doctor in advance.`
        }
    ];

    return (
        <div id='Pregnancy' style={{ padding: '60px 5%', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{
                textAlign: 'center',
                marginBottom: '10px',
                color: '#FF1493',
                fontSize: window.innerWidth < 600 ? '1.8rem' : '2.5rem' // মোবাইল ফন্ট অ্যাডজাস্ট
            }}>
                Pregnant Mom Care Guide
            </h2>
            <p style={{ textAlign: 'center', marginBottom: '40px', color: '#666', fontSize: '15px' }}>
                Vital information from pregnancy to delivery, all in one place.
            </p>

            <div style={{
                display: 'grid',
                // ⬇️ এটি রেসপন্সিভ গ্রিড তৈরি করবে: ডেক্সটপে ৪টি, মোবাইলে ১টি অটোমেটিক হবে
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '20px',
                marginTop: '20px'
            }}>
                {careData.map((item) => (
                    <div key={item.id}
                        style={{
                            backgroundColor: item.color,
                            padding: '30px 20px',
                            borderRadius: '25px',
                            boxShadow: '0 8px 25px rgba(0,0,0,0.04)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            border: '1px solid rgba(0,0,0,0.05)',
                            transition: '0.3s',
                            cursor: 'pointer',
                            textAlign: 'center'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        onClick={() => setSelectedDetail(item)}
                    >
                        <div>
                            <div style={{ fontSize: '45px', marginBottom: '15px' }}>{item.icon}</div>
                            <h3 style={{ marginBottom: '10px', color: '#333', fontSize: '1.25rem' }}>{item.title}</h3>
                            <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6' }}>{item.shortDesc}</p>
                        </div>
                        <button
                            style={{
                                marginTop: '20px',
                                padding: '12px',
                                border: 'none',
                                backgroundColor: '#FF1493',
                                color: '#fff',
                                borderRadius: '12px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                fontSize: '14px',
                                transition: '0.2s'
                            }}
                        >
                            View Details
                        </button>
                    </div>
                ))}
            </div>

            {/* --- Detail Modal (Responsive) --- */}
            {selectedDetail && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 11000,
                    padding: '15px',
                    backdropFilter: 'blur(10px)'
                }}>
                    <div style={{
                        backgroundColor: '#fff',
                        padding: window.innerWidth < 600 ? '30px 20px' : '40px',
                        borderRadius: '30px',
                        maxWidth: '600px',
                        width: '100%',
                        maxHeight: '90vh', // মোবাইলে স্ক্রল করার জন্য
                        overflowY: 'auto',
                        position: 'relative',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                    }}>
                        <button
                            onClick={() => setSelectedDetail(null)}
                            style={{
                                position: 'absolute', top: '20px', right: '20px',
                                border: 'none', background: '#f0f0f0', borderRadius: '50%',
                                width: '35px', height: '35px', cursor: 'pointer', fontSize: '18px'
                            }}
                        >✖</button>

                        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                            <span style={{ fontSize: '50px' }}>{selectedDetail.icon}</span>
                            <h2 style={{ color: '#FF1493', marginTop: '10px', fontSize: '1.5rem' }}>{selectedDetail.title}</h2>
                        </div>

                        <div style={{
                            lineHeight: '1.7',
                            color: '#444',
                            fontSize: '15px',
                            whiteSpace: 'pre-line',
                            backgroundColor: '#f9f9f9',
                            padding: '20px',
                            borderRadius: '20px',
                            border: '1px dashed #FF1493',
                            textAlign: 'left'
                        }}>
                            {selectedDetail.details}
                        </div>

                        <div style={{ textAlign: 'center', marginTop: '25px' }}>
                            <button
                                onClick={() => setSelectedDetail(null)}
                                style={{
                                    padding: '12px 35px',
                                    borderRadius: '30px',
                                    border: 'none',
                                    backgroundColor: '#333',
                                    color: '#fff',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    width: window.innerWidth < 600 ? '100%' : 'auto'
                                }}
                            >Close Guide</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuickCareSections;