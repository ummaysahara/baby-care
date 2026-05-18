import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../data/blogData";

const PostDetails = () => {
    const { id } = useParams();
    const post = blogPosts.find((p) => p.id == parseInt(id));

    if (!post) {
        return (
            <div style={{ textAlign: "center", padding: "100px" }}>
                <h2>Article Not Found!</h2>
                <Link to="/" style={{ color: "#FF1493" }}>Back to Home</Link>
            </div>
        );
    }

    // --- ID অনুযায়ী ডিটেইলস কন্টেন্ট ---

    // ১. Fever Details (সহ আগের দেওয়া সব কোড)
    const feverDetails = (
        <div>
            <section style={{ marginBottom: "30px" }}>
                <h2 style={{ color: "#FF1493" }}>Baby Fever Complete Guide</h2>

                <p>
                    A temperature of <strong>100.4°F (38°C)</strong> or higher is considered
                    fever in babies. Fever is not a disease — it is the body's natural
                    defense against infection.
                </p>
            </section>

            {/* Causes */}
            <section style={{ marginBottom: "30px" }}>
                <h3>🤒 Common Causes of Fever</h3>
                <ul>
                    <li>Viral infections (most common)</li>
                    <li>Bacterial infections</li>
                    <li>Teething (mild temperature rise only)</li>
                    <li>After vaccination</li>
                    <li>Ear or throat infection</li>
                </ul>
            </section>

            {/* Red Flags */}
            <div style={{
                backgroundColor: "#fff5f5",
                padding: "20px",
                borderRadius: "15px",
                borderLeft: "5px solid red",
                marginBottom: "30px"
            }}>
                <h3>⚠️ Go to Doctor Immediately If:</h3>
                <ul>
                    <li>Baby under 3 months with fever</li>
                    <li>Temperature above 102°F</li>
                    <li>Breathing difficulty</li>
                    <li>Seizure or unconsciousness</li>
                    <li>Not drinking or urinating</li>
                    <li>Continuous vomiting</li>
                </ul>
            </div>

            {/* Home care */}
            <section style={{ marginBottom: "30px" }}>
                <h3>🏠 Home Care Tips</h3>
                <ul>
                    <li>Give plenty of fluids</li>
                    <li>Dress baby lightly</li>
                    <li>Use lukewarm sponge</li>
                    <li>Ensure enough rest</li>
                    <li>Never give medicine without doctor advice</li>
                </ul>
            </section>

            {/* Temperature guide */}
            <section>
                <h3>🌡️ Temperature Guide</h3>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                        <tr>
                            <td style={{ border: "1px solid #ddd", padding: "12px" }}>Normal</td>
                            <td style={{ border: "1px solid #ddd", padding: "12px" }}>97–99°F</td>
                        </tr>
                        <tr>
                            <td style={{ border: "1px solid #ddd", padding: "12px" }}>Mild Fever</td>
                            <td style={{ border: "1px solid #ddd", padding: "12px" }}>100–101°F</td>
                        </tr>
                        <tr>
                            <td style={{ border: "1px solid #ddd", padding: "12px" }}>High Fever</td>
                            <td style={{ border: "1px solid #ddd", padding: "12px" }}>102°F+</td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </div>
    );


    // ২. Food Chart Details
    // ২. 6+ Months Food Chart Details
    const foodDetails = (
        <div style={{ animation: "fadeIn 0.5s ease-in" }}>

            {/* Title */}
            <section style={{ marginBottom: "30px" }}>
                <h2 style={{ color: "#FF1493" }}>6+ Months Baby Food Guide (Weaning Stage)</h2>
                <p>
                    At 6 months, babies start solid foods along with breast milk or formula.
                    Solid food is mainly for taste and nutrition support. Breast milk remains
                    the primary source of nutrition.
                </p>
            </section>

            {/* Daily Food Chart */}
            <section>
                <h3>Daily Food Schedule (Example)</h3>

                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", margin: "20px 0" }}>
                        <thead>
                            <tr style={{ backgroundColor: "#4CAF50", color: "white" }}>
                                <th style={{ padding: "12px", border: "1px solid #ddd" }}>Time</th>
                                <th style={{ padding: "12px", border: "1px solid #ddd" }}>Food</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>Morning</td>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                                    Breast milk / Formula (main nutrition)
                                </td>
                            </tr>

                            <tr>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>Breakfast</td>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                                    Rice cereal / Suji / Oats porridge (thin paste)
                                </td>
                            </tr>

                            <tr>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>Mid Snack</td>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                                    Mashed banana or apple puree
                                </td>
                            </tr>

                            <tr>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>Lunch</td>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                                    Soft khichuri / mashed rice + dal
                                </td>
                            </tr>

                            <tr>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>Evening</td>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                                    Boiled mashed potato / carrot puree
                                </td>
                            </tr>

                            <tr>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>Night</td>
                                <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                                    Breast milk / Formula
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Feed vs Avoid */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "20px",
                    marginTop: "30px"
                }}
            >

                {/* What to feed */}
                <div style={{
                    backgroundColor: "#e8f5e9",
                    padding: "20px",
                    borderRadius: "15px"
                }}>
                    <h3 style={{ color: "#2e7d32" }}>✅ What To Feed</h3>
                    <ul>
                        <li>Rice cereal (iron fortified)</li>
                        <li>Mashed banana, apple puree</li>
                        <li>Potato, carrot, pumpkin mash</li>
                        <li>Suji or oats porridge</li>
                        <li>Dal water → later thick dal</li>
                        <li>Soft khichuri</li>
                        <li>Plain yogurt</li>
                        <li>Egg yolk (well cooked)</li>
                    </ul>
                </div>

                {/* Avoid */}
                <div style={{
                    backgroundColor: "#ffebee",
                    padding: "20px",
                    borderRadius: "15px"
                }}>
                    <h3 style={{ color: "#c62828" }}>❌ Avoid These</h3>
                    <ul>
                        <li>Honey (before 1 year)</li>
                        <li>Salt or sugar</li>
                        <li>Cow milk as main drink</li>
                        <li>Hard foods (nuts, whole grapes)</li>
                        <li>Spicy or processed food</li>
                        <li>Choking risk foods</li>
                    </ul>
                </div>
            </div>

            {/* Feeding rules */}
            <section style={{ marginTop: "40px" }}>
                <h3>Important Feeding Rules</h3>
                <ul>
                    <li>Start with 1–2 solid meals daily → slowly increase.</li>
                    <li>Introduce one new food at a time.</li>
                    <li>Observe 3 days for allergy.</li>
                    <li>Food must be very soft.</li>
                    <li>Do not force feed.</li>
                    <li>Breast milk remains main nutrition.</li>
                </ul>
            </section>

        </div>
    );


    // ৩. Sleep Routine Details
    const sleepDetails = (
        <div>
            <h2>Baby Sleep Routine Guide</h2>

            <p>
                Good sleep supports baby brain development, immunity and growth.
                A consistent routine helps babies sleep peacefully.
            </p>

            <h3>😴 How Much Sleep Needed</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                    <tr>
                        <td style={{ border: "1px solid #ddd", padding: "12px" }}>0–3 months</td>
                        <td style={{ border: "1px solid #ddd", padding: "12px" }}>14–17 hours</td>
                    </tr>
                    <tr>
                        <td style={{ border: "1px solid #ddd", padding: "12px" }}>4–11 months</td>
                        <td style={{ border: "1px solid #ddd", padding: "12px" }}>12–15 hours</td>
                    </tr>
                    <tr>
                        <td style={{ border: "1px solid #ddd", padding: "12px" }}>1–2 years</td>
                        <td style={{ border: "1px solid #ddd", padding: "12px" }}>11–14 hours</td>
                    </tr>
                </tbody>
            </table>

            <h3>🌙 Healthy Sleep Routine</h3>
            <ul>
                <li>Fixed bedtime daily</li>
                <li>Warm bath before sleep</li>
                <li>Quiet dark room</li>
                <li>No screen before bed</li>
                <li>Comfort feeding if needed</li>
            </ul>

            <h3>⚠️ Sleep Problems</h3>
            <ul>
                <li>Frequent waking</li>
                <li>Crying at night</li>
                <li>Irregular sleep schedule</li>
                <li>Refusing naps</li>
            </ul>

            <p><strong>Tip:</strong> Consistency is the key to better sleep.</p>
        </div>
    );

    return (
        <div style={{ padding: "40px 20px", maxWidth: "900px", margin: "0 auto", color: "#333", lineHeight: "1.8" }}>
            <Link to="/" style={{ color: "#FF1493", textDecoration: "none", fontWeight: "bold" }}>← Back to Articles</Link>

            <header style={{ marginTop: "30px" }}>
                <h1 style={{ fontSize: "2.5rem", color: "#333" }}>{post.title}</h1>
                <p style={{ color: "#888" }}>{post.date} | {post.category}</p>
            </header>

            <img src={post.image} alt={post.title} style={{ width: "100%", borderRadius: "20px", marginTop: "20px", marginBottom: "30px", maxHeight: "450px", objectFit: "cover" }} />

            <div style={{ fontSize: "18px" }}>
                {post.id === 1 && feverDetails}
                {post.id === 2 && foodDetails}
                {post.id === 3 && sleepDetails}
            </div>

            <footer style={{ marginTop: "50px", padding: "20px", backgroundColor: "#f9f9f9", borderRadius: "10px", fontSize: "14px", borderLeft: "5px solid #FF1493" }}>
                <p><strong>Disclaimer:</strong> This guide is for informational purposes only and serves as a general guide. Always consult with a pediatric infectious disease specialist.</p>
            </footer>
        </div>
    );
};

// এই যে এক্সপোর্ট ডিফোল্ট
export default PostDetails;