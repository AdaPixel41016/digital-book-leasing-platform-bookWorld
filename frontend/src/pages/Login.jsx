import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider as googleProvider } from "../firebase.js";

import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();

    const loginWithGoogle = async () => {
        try {
            // Force account selection every time
            googleProvider.setCustomParameters({ prompt: "select_account" });

            const result = await signInWithPopup(auth, googleProvider);
            setUser(result.user);

            alert(`Login successful! Welcome ${result.user.displayName}`);
            navigate("/dashboard");
        } catch (error) {
            console.error("Login failed:", error);
            alert("Login failed: " + error.message);
        }
    };

    const goToHome = () => navigate("/");
    const goToDashboard = () => navigate("/dashboard");

    return (
        <div
            style={{
                height: "100vh",
                width: "100vw",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg, #6a11cb, #2575fc)",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                overflow: "hidden",
            }}
        >
            <div
                style={{
                    backgroundColor: "white",
                    padding: "50px 30px",
                    borderRadius: "15px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                    textAlign: "center",
                    width: "90%",
                    maxWidth: "400px",
                    transition: "transform 0.3s",
                }}
            >
                <h2 style={{ marginBottom: "20px", color: "#333" }}>Welcome Back!</h2>

                {user ? (
                    <div>
                        <p style={{ fontWeight: "bold", color: "#555" }}>
                            Logged in as: {user.displayName}
                        </p>
                        <p style={{ color: "#777" }}>Email: {user.email}</p>
                        <div style={{ marginTop: "20px", display: "flex", gap: "10px", justifyContent: "center" }}>
                            <button
                                onClick={goToHome}
                                style={{
                                    padding: "10px 20px",
                                    backgroundColor: "#0077cc",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "8px",
                                    cursor: "pointer",
                                    fontWeight: "bold",
                                }}
                            >
                                Home
                            </button>
                            <button
                                onClick={goToDashboard}
                                style={{
                                    padding: "10px 20px",
                                    backgroundColor: "#34A853",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "8px",
                                    cursor: "pointer",
                                    fontWeight: "bold",
                                }}
                            >
                                Dashboard
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <button
                            onClick={loginWithGoogle}
                            style={{
                                padding: "12px 25px",
                                background: "linear-gradient(90deg, #4285F4, #34A853)",
                                color: "white",
                                border: "none",
                                borderRadius: "30px",
                                cursor: "pointer",
                                fontSize: "16px",
                                fontWeight: "bold",
                                boxShadow: "0 5px 15px rgba(66, 133, 244, 0.4)",
                                transition: "all 0.3s ease",
                                marginBottom: "15px",
                            }}
                        >
                            Sign in with Google
                        </button>
                        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                            <button
                                onClick={goToHome}
                                style={{
                                    padding: "10px 20px",
                                    backgroundColor: "#0077cc",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "8px",
                                    cursor: "pointer",
                                    fontWeight: "bold",
                                }}
                            >
                                Home
                            </button>
                        </div>
                    </>
                )}

                <p style={{ marginTop: "20px", color: "#aaa", fontSize: "14px" }}>
                    By signing in, you agree to our Terms and Conditions.
                </p>
            </div>
        </div>
    );
}
