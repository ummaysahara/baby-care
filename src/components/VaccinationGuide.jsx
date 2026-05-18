import React, { useState } from 'react';

const VaccineGuide = () => {
    const [filter, setFilter] = useState('all');

    const vaccineData = [
        { id: 1, name: "BCG", age: "At birth", benefit: "Protects against Tuberculosis (TB).", type: "Government" },
        { id: 2, name: "Pentavalent", age: "6, 10, 14 weeks", benefit: "Protects against Diphtheria, Pertussis, Tetanus, Hepatitis B, and Hib.", type: "Government" },
        { id: 3, name: "PCV", age: "6, 10, 14 weeks", benefit: "Protects against Pneumonia and Meningitis.", type: "Government" },
        { id: 4, name: "Rotavirus", age: "6, 10, 14 weeks", benefit: "Prevents severe diarrhea caused by Rotavirus.", type: "Private/Essential" },
        { id: 5, name: "IPV/OPV", age: "6, 10, 14 weeks", benefit: "Protects against Polio (Paralysis).", type: "Government" },
        { id: 6, name: "MR/MMR", age: "9 & 15 months", benefit: "Protects against Measles, Mumps, and Rubella.", type: "Government" },
        { id: 7, name: "Chickenpox", age: "12-15 months", benefit: "Protects against Varicella (Chickenpox).", type: "Private" },
        { id: 8, name: "Hepatitis A", age: "12 months+", benefit: "Protects against liver infection (Jaundice).", type: "Private" },
        { id: 9, name: "Typhoid", age: "6-9 months+", benefit: "Prevents Typhoid fever.", type: "Private/Essential" },
        { id: 10, name: "Influenza (Flu)", age: "6 months+ (Yearly)", benefit: "Protects against seasonal flu and respiratory issues.", type: "Private" },
    ];

    const filteredVaccines = filter === 'all' ? vaccineData : vaccineData.filter(v => v.type.includes(filter));

    return (
        <section id="vaccine-guide" style={{ padding: '80px 5%', backgroundColor: '#fdf7f9' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{ textAlign: 'center', color: '#b01273', fontSize: '2.5rem', marginBottom: '10px' }}>Baby Vaccination Schedule</h2>
                <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px' }}>Ensure your baby's future with timely vaccinations.</p>

                {/* Filter Buttons */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '40px', flexWrap: 'wrap' }}>
                    {['all', 'Government', 'Private'].map(t => (
                        <button
                            key={t}
                            onClick={() => setFilter(t)}
                            style={{
                                padding: '10px 25px',
                                borderRadius: '25px',
                                border: '2px solid #FF1493',
                                backgroundColor: filter === t ? '#FF1493' : 'transparent',
                                color: filter === t ? '#fff' : '#FF1493',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                transition: '0.3s'
                            }}
                        >
                            {t === 'all' ? 'All Vaccines' : t + ' Vaccines'}
                        </button>
                    ))}
                </div>

                {/* Vaccine Table/Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '20px'
                }}>
                    {filteredVaccines.map((v) => (
                        <div key={v.id} style={{
                            background: '#fff',
                            padding: '25px',
                            borderRadius: '20px',
                            boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                            borderLeft: `6px solid ${v.type === 'Government' ? '#4CAF50' : '#FF1493'}`
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <h3 style={{ color: '#333', marginBottom: '5px' }}>{v.name}</h3>
                                <span style={{
                                    fontSize: '11px',
                                    padding: '4px 10px',
                                    borderRadius: '10px',
                                    backgroundColor: v.type === 'Government' ? '#e8f5e9' : '#fce4ec',
                                    color: v.type === 'Government' ? '#2e7d32' : '#c2185b',
                                    fontWeight: 'bold'
                                }}>{v.type}</span>
                            </div>
                            <p style={{ fontSize: '14px', color: '#FF1493', fontWeight: 'bold', marginBottom: '10px' }}>Age: {v.age}</p>
                            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}><strong>Benefit:</strong> {v.benefit}</p>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#fff4f9', borderRadius: '15px', textAlign: 'center', border: '1px dashed #FF1493' }}>
                    <p style={{ color: '#b01273', fontWeight: 'bold' }}>⚠️ Note: Always consult your pediatrician for the exact schedule and brand availability.</p>
                </div>
            </div>
        </section>
    );
};

export default VaccineGuide;