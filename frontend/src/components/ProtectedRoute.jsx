// ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    // 1️⃣ Show a full-page loading screen while Firebase checks auth
    if (loading) {
        return (
            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                width: "100vw",
                background: "#111",      // dark background
                color: "#fff",           // white text
                fontSize: "1.5rem",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
            }}>
                Loading...
            </div>
        );
    }

    // 2️⃣ If user is NOT logged in, redirect to login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 3️⃣ Only render children (Dashboard, Menu, etc.) when user exists
    return children;
}
