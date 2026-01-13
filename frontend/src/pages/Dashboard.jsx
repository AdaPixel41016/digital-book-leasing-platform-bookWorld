import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { FaWallet, FaBook, FaTrash } from "react-icons/fa";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.js";

export default function Dashboard() {
    const {
        user,
        loading,
        setUser,
        walletBalance,
        leasedBooks,
        setLeasedBooks,
    } = useAuth();

    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && !user) {
            navigate("/login"); // redirect to login if not logged in
        }
    }, [user, loading, navigate]);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            navigate("/login");
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    const goToHome = () => navigate("/");

    const removeBook = (bookId) => {
        const updatedBooks = leasedBooks.filter((b) => b.id !== bookId);
        setLeasedBooks(updatedBooks);
        alert("📚 Book removed from your leased list");
    };

    // Show loading spinner while auth is initializing
    if (loading) {
        return (
            <div
                style={{
                    height: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "24px",
                    color: "#0077cc",
                    fontWeight: "bold",
                }}
            >
                Loading Dashboard...
            </div>
        );
    }

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100vw",
                backgroundColor: "#f5f7fa",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                padding: "40px 20px",
                boxSizing: "border-box",
            }}
        >
            <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%" }}>
                {/* Header */}
                <header
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "40px",
                        flexWrap: "wrap",
                        gap: "10px",
                    }}
                >
                    <h1 style={{ color: "#333", fontSize: "2.5rem" }}>Dashboard</h1>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        <button
                            onClick={handleLogout}
                            style={{
                                padding: "10px 20px",
                                backgroundColor: "#ff4d4f",
                                color: "#fff",
                                border: "none",
                                borderRadius: "8px",
                                cursor: "pointer",
                                fontWeight: "bold",
                            }}
                        >
                            Logout
                        </button>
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
                            onClick={() => navigate("/menu")}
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
                            Browse Books
                        </button>
                    </div>
                </header>

                {/* User Info */}
                {user && (
                    <>
                        <section
                            style={{
                                backgroundColor: "#fff",
                                padding: "50px",
                                borderRadius: "25px",
                                boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
                                marginBottom: "40px",
                                textAlign: "center",
                            }}
                        >
                            <h2
                                style={{
                                    color: "#0077cc",
                                    fontSize: "2.2rem",
                                    marginBottom: "10px",
                                    fontWeight: "bold",
                                }}
                            >
                                Welcome, {user.displayName}!
                            </h2>
                            <p style={{ color: "#555", fontSize: "1.2rem" }}>
                                Your email: {user.email}
                            </p>
                        </section>

                        {/* Wallet & Leased Books */}
                        <section
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                gap: "30px",
                                flexWrap: "wrap",
                            }}
                        >
                            {/* Wallet Card */}
                            <div
                                style={{
                                    flex: "1 1 45%",
                                    minWidth: "300px",
                                    maxWidth: "600px",
                                    backgroundColor: "#e6f7ff",
                                    padding: "40px",
                                    borderRadius: "20px",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                                    textAlign: "center",
                                }}
                            >
                                <FaWallet
                                    size={50}
                                    color="#0077cc"
                                    style={{ marginBottom: "15px" }}
                                />
                                <h3
                                    style={{
                                        marginBottom: "10px",
                                        fontSize: "1.8rem",
                                        color: "#0077cc",
                                    }}
                                >
                                    Wallet
                                </h3>
                                <p style={{ fontSize: "1.3rem", fontWeight: "bold" }}>
                                    ₹{walletBalance} credits
                                </p>
                            </div>

                            {/* Leased Books Card */}
                            <div
                                style={{
                                    flex: "1 1 45%",
                                    minWidth: "300px",
                                    maxWidth: "600px",
                                    backgroundColor: "#fff0f6",
                                    padding: "40px",
                                    borderRadius: "20px",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                                }}
                            >
                                <FaBook
                                    size={50}
                                    color="#ff4d6e"
                                    style={{ marginBottom: "15px" }}
                                />
                                <h3
                                    style={{
                                        marginBottom: "15px",
                                        fontSize: "1.8rem",
                                        color: "#ff4d6e",
                                        textAlign: "center",
                                    }}
                                >
                                    Leased Books ({leasedBooks.length})
                                </h3>

                                <ul
                                    style={{
                                        listStyle: "none",
                                        padding: 0,
                                        maxHeight: "250px",
                                        overflowY: "auto",
                                    }}
                                >
                                    {leasedBooks.length === 0 ? (
                                        <li
                                            style={{
                                                color: "#888",
                                                textAlign: "center",
                                            }}
                                        >
                                            No books leased yet
                                        </li>
                                    ) : (
                                        leasedBooks.map((book) => (
                                            <li
                                                key={book.id}
                                                style={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    marginBottom: "8px",
                                                    padding: "8px 12px",
                                                    background: "#fff",
                                                    borderRadius: "8px",
                                                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                                                    gap: "10px",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        flex: 1,
                                                        overflow: "hidden",
                                                        textOverflow: "ellipsis",
                                                        whiteSpace: "nowrap",
                                                    }}
                                                >
                                                    📖 {book.title || book.bookId}
                                                </span>
                                                <button
                                                    onClick={() => removeBook(book.id)}
                                                    style={{
                                                        flex: "0 0 auto",
                                                        backgroundColor: "#ff4d4f",
                                                        color: "#fff",
                                                        border: "none",
                                                        borderRadius: "6px",
                                                        padding: "4px 8px",
                                                        cursor: "pointer",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                    }}
                                                >
                                                    <FaTrash />
                                                </button>
                                            </li>
                                        ))
                                    )}
                                </ul>
                            </div>
                        </section>
                    </>
                )}
            </div>
        </div>
    );
}
