import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { QRCodeCanvas } from "qrcode.react";

export default function Payment() {
    const navigate = useNavigate();
    const {
        cart,
        setCart,
        walletBalance,
        setWalletBalance,
        leasedBooks,
        setLeasedBooks,
    } = useAuth();

    const [paymentMethod, setPaymentMethod] = useState("wallet");

    // 🔹 UPI DETAILS (CHANGE THIS)
    const UPI_ID = "yourupi@bank"; // replace with real UPI ID
    const MERCHANT_NAME = "Digital Book Lease";

    if (!cart.length) {
        return (
            <div style={pageCenter}>
                <div>
                    <h2 style={{ color: "#333" }}>Your cart is empty</h2>
                    <button style={btnBlue} onClick={() => navigate("/menu")}>
                        Go to Menu
                    </button>
                </div>
            </div>
        );
    }

    const totalPrice = cart.reduce((sum, book) => sum + book.price, 0);

    const upiUrl = `upi://pay?pa=${UPI_ID}&pn=${MERCHANT_NAME}&am=${totalPrice}&cu=INR`;

    const payWithWallet = () => {
        if (walletBalance < totalPrice) {
            alert("❌ Insufficient wallet balance");
            return;
        }

        setWalletBalance(walletBalance - totalPrice);
        setLeasedBooks([...leasedBooks, ...cart]);
        setCart([]);

        navigate("/receipt", {
            state: {
                amount: totalPrice,
                method: "Wallet",
                books: cart,
            },
        });
    };

    const removeFromCart = (id) => {
        setCart(cart.filter((b) => b.id !== id));
    };

    return (
        <div style={pageCenter}>
            <div style={card}>
                <h2 style={{ textAlign: "center", color: "#222" }}>
                    Cart Summary
                </h2>

                {cart.map((book) => (
                    <div key={book.id} style={cartItem}>
                        <span style={{ color: "#111" }}>
                            {book.title} — ₹{book.price}
                        </span>
                        <button
                            style={removeBtn}
                            onClick={() => removeFromCart(book.id)}
                        >
                            Remove
                        </button>
                    </div>
                ))}

                <p style={totalText}>Total: ₹{totalPrice}</p>

                {/* 🔹 PAYMENT METHOD */}
                <div style={{ marginTop: "20px" }}>
                    <label style={radioRow}>
                        <input
                            type="radio"
                            value="wallet"
                            checked={paymentMethod === "wallet"}
                            onChange={() => setPaymentMethod("wallet")}
                        />
                        Wallet
                    </label>

                    <label style={radioRow}>
                        <input
                            type="radio"
                            value="upi"
                            checked={paymentMethod === "upi"}
                            onChange={() => setPaymentMethod("upi")}
                        />
                        UPI (QR Code)
                    </label>
                </div>

                {/* 🔹 WALLET */}
                {paymentMethod === "wallet" && (
                    <button style={payBtnGreen} onClick={payWithWallet}>
                        Pay with Wallet
                    </button>
                )}

                {/* 🔹 UPI QR PAYMENT */}
                {paymentMethod === "upi" && (
                    <div style={{ textAlign: "center", marginTop: "20px" }}>
                        <p style={{ fontWeight: "bold", color: "#111" }}>
                            Scan & Pay using any UPI app
                        </p>

                        <QRCodeCanvas value={upiUrl} size={220} />

                        <p style={{ marginTop: "10px", color: "#333" }}>
                            Amount: ₹{totalPrice}
                        </p>

                        <button
                            style={payBtnGreen}
                            onClick={() => {
                                setLeasedBooks([...leasedBooks, ...cart]);
                                setCart([]);
                                navigate("/receipt", {
                                    state: {
                                        amount: totalPrice,
                                        method: "UPI",
                                        books: cart,
                                    },
                                });
                            }}
                        >
                            I have paid
                        </button>
                    </div>
                )}

                <button style={btnBlack} onClick={() => navigate("/menu")}>
                    Back to Menu
                </button>
            </div>
        </div>
    );
}

/* 🔹 STYLES */

const pageCenter = {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fa",
};


const card = {
    width: "100%",
    maxWidth: "420px",
    margin: "0 auto",
    background: "#fff",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
};


const cartItem = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    marginTop: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
};

const removeBtn = {
    background: "#ff4d4f",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer",
};

const totalText = {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "1.2rem",
    marginTop: "20px",
    color: "#111",
};

const radioRow = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px",
    color: "#111",
};

const payBtnGreen = {
    width: "100%",
    marginTop: "20px",
    padding: "14px",
    background: "#34A853",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
};

const btnBlack = {
    width: "100%",
    marginTop: "12px",
    padding: "14px",
    background: "#212121",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
};

const btnBlue = {
    padding: "10px 20px",
    background: "#0077cc",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
};
