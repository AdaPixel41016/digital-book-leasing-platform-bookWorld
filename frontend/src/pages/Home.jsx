import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
    const navigate = useNavigate();
    const { user } = useAuth(); // Check if user is logged in

    const goToLogin = () => navigate("/login");
    const goToDashboard = () => navigate("/dashboard");

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100vw",
                display: "flex",
                flexDirection: "column",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                background: "linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%)",
                padding: "40px 20px",
                boxSizing: "border-box",
            }}
        >
            {/* Header / Navbar */}
            <header
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "60px",
                    width: "100%",
                    maxWidth: "1200px",
                    margin: "0 auto 60px auto",
                }}
            >
                <h1 style={{ color: "#0077cc", fontSize: "2rem" }}>Book World</h1>
                <div style={{ display: "flex", gap: "10px" }}>
                    {user ? (
                        <button
                            onClick={goToDashboard}
                            style={{
                                padding: "10px 20px",
                                fontSize: "1rem",
                                fontWeight: "bold",
                                borderRadius: "8px",
                                border: "none",
                                backgroundColor: "#34A853",
                                color: "#fff",
                                cursor: "pointer",
                            }}
                        >
                            Dashboard
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={goToLogin}
                                style={{
                                    padding: "10px 20px",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    borderRadius: "8px",
                                    border: "none",
                                    backgroundColor: "#4285F4",
                                    color: "#fff",
                                    cursor: "pointer",
                                }}
                            >
                                Login
                            </button>
                            <button
                                onClick={goToDashboard}
                                style={{
                                    padding: "10px 20px",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    borderRadius: "8px",
                                    border: "none",
                                    backgroundColor: "#0077cc",
                                    color: "#fff",
                                    cursor: "pointer",
                                }}
                            >
                                Dashboard
                            </button>
                        </>
                    )}
                </div>
            </header>

            {/* Hero Section */}
            <section
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: 1,
                    textAlign: "center",
                    width: "100%",
                    maxWidth: "900px",
                    margin: "0 auto",
                }}
            >
                <h1
                    style={{
                        fontSize: "3.5rem",
                        color: "#0077cc",
                        marginBottom: "20px",
                    }}
                >
                    Explore Indian Literature, Lease Books, Earn Credits
                </h1>
                <p
                    style={{
                        fontSize: "1.2rem",
                        color: "#555",
                        marginBottom: "40px",
                        lineHeight: "1.6",
                    }}
                >
                    Discover regional books, folk stories, mythology, and fantasy. Lease books for a
                    flexible period, earn platform credits, and find nearby bookstores using Google Maps.
                </p>

                {!user && (
                    <button
                        onClick={goToLogin}
                        style={{
                            padding: "16px 36px",
                            fontSize: "1.25rem",
                            borderRadius: "8px",
                            border: "none",
                            backgroundColor: "#4285F4",
                            color: "#fff",
                            cursor: "pointer",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                            transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => (e.target.style.backgroundColor = "#3367d6")}
                        onMouseLeave={(e) => (e.target.style.backgroundColor = "#4285F4")}
                    >
                        Get Started
                    </button>
                )}
            </section>

            {/* Info Cards Section */}
            <section
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "30px",
                    width: "100%",
                    maxWidth: "1200px",
                    margin: "60px auto 40px auto",
                }}
            >
                {[
                    {
                        title: "Lease Books",
                        desc: "Pay only for the period you read. Flexible leasing options.",
                        color: "#e6f7ff",
                    },
                    {
                        title: "Earn Credits",
                        desc: "Buy, lease, or refer friends and earn platform credits.",
                        color: "#fff0f6",
                    },
                    {
                        title: "Find Bookstores",
                        desc: "Use Google Maps to locate nearby bookstores.",
                        color: "#e6ffed",
                    },
                ].map((card, index) => (
                    <div
                        key={index}
                        style={{
                            backgroundColor: card.color,
                            padding: "30px",
                            borderRadius: "15px",
                            boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                            textAlign: "center",
                            width: "100%",
                            height: "100%",
                        }}
                    >
                        <h3 style={{ marginBottom: "15px", color: "#0077cc" }}>{card.title}</h3>
                        <p style={{ color: "#555", lineHeight: "1.6" }}>{card.desc}</p>
                    </div>
                ))}
            </section>

            {/* Footer */}
            <footer
                style={{
                    width: "100%",
                    textAlign: "center",
                    padding: "20px",
                    color: "#888",
                    fontSize: "0.9rem",
                }}
            >
                © 2026 BookLease. All rights reserved.
            </footer>
        </div>
    );
}
