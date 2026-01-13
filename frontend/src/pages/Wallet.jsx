import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Wallet() {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Temporary static balance (later from backend)
    const walletBalance = 500;

    return (
        <div
            style={{
                minHeight: "100vh",
                padding: "40px",
                background: "#f5f7fa",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            }}
        >
            <h2 style={{ marginBottom: "20px", color: "#0077cc" }}>Wallet</h2>

            {user ? (
                <div
                    style={{
                        maxWidth: "500px",
                        background: "#fff",
                        padding: "30px",
                        borderRadius: "15px",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                    }}
                >
                    <p style={{ fontSize: "1.1rem" }}>
                        User: <strong>{user.displayName}</strong>
                    </p>

                    <p style={{ fontSize: "1.3rem", marginTop: "10px" }}>
                        Wallet Balance: <strong>₹{walletBalance}</strong>
                    </p>

                    <button
                        onClick={() => navigate("/menu")}
                        style={{
                            marginTop: "20px",
                            padding: "10px 20px",
                            backgroundColor: "#34A853",
                            color: "#fff",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: "bold",
                            cursor: "pointer",
                        }}
                    >
                        Browse Books
                    </button>
                </div>
            ) : (
                <p>Please login to view wallet</p>
            )}
        </div>
    );
}
