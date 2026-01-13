// Menu.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { collection, query, onSnapshot, getDocs, doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function Menu() {
    const navigate = useNavigate();
    const { user, cart, setCart, walletBalance, loading } = useAuth();
    const [books, setBooks] = useState([]);
    const [uploading, setUploading] = useState(false);

    // Full 50-book static list
    const staticBooks = [
        { id: 1, title: "Ramayana", author: "Valmiki", genre: "Mythology", price: 150 },
        { id: 2, title: "Mahabharata", author: "Vyasa", genre: "Mythology", price: 200 },
        { id: 3, title: "Ponniyin Selvan", author: "Kalki", genre: "Historical Fiction", price: 180 },
        { id: 4, title: "Folk Tales of India", author: "Anant Pai", genre: "Folk Stories", price: 120 },
        { id: 5, title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", genre: "Fantasy", price: 250 },
        { id: 6, title: "Shiva Trilogy: The Immortals of Meluha", author: "Amish Tripathi", genre: "Mythology", price: 220 },
        { id: 7, title: "Shiva Trilogy: The Secret of the Nagas", author: "Amish Tripathi", genre: "Mythology", price: 230 },
        { id: 8, title: "Shiva Trilogy: The Oath of the Vayuputras", author: "Amish Tripathi", genre: "Mythology", price: 240 },
        { id: 9, title: "The Palace of Illusions", author: "Chitra Banerjee Divakaruni", genre: "Historical Fiction", price: 210 },
        { id: 10, title: "Quest for Nothing", author: "Devdutt Pattanaik", genre: "Mythology", price: 160 },
        { id: 11, title: "The Krishna Key", author: "Ashwin Sanghi", genre: "Mythology", price: 250 },
        { id: 12, title: "Chanakya’s Chant", author: "Ashwin Sanghi", genre: "Historical Fiction", price: 200 },
        { id: 13, title: "Five Point Someone", author: "Chetan Bhagat", genre: "Fiction", price: 180 },
        { id: 14, title: "One Night @ the Call Center", author: "Chetan Bhagat", genre: "Fiction", price: 170 },
        { id: 15, title: "The 3 Mistakes of My Life", author: "Chetan Bhagat", genre: "Fiction", price: 190 },
        { id: 16, title: "The White Tiger", author: "Aravind Adiga", genre: "Fiction", price: 220 },
        { id: 17, title: "The God of Small Things", author: "Arundhati Roy", genre: "Fiction", price: 210 },
        { id: 18, title: "Midnight’s Children", author: "Salman Rushdie", genre: "Historical Fiction", price: 230 },
        { id: 19, title: "The Inheritance of Loss", author: "Kiran Desai", genre: "Fiction", price: 200 },
        { id: 20, title: "India: A History", author: "John Keay", genre: "History", price: 240 },
        { id: 21, title: "Bhagavad Gita", author: "Vyasa", genre: "Mythology", price: 150 },
        { id: 22, title: "Upanishads", author: "Multiple", genre: "Philosophy", price: 160 },
        { id: 23, title: "Arthashastra", author: "Chanakya", genre: "Political Science", price: 180 },
        { id: 24, title: "Malgudi Days", author: "R.K. Narayan", genre: "Fiction", price: 170 },
        { id: 25, title: "Swami and Friends", author: "R.K. Narayan", genre: "Fiction", price: 160 },
        { id: 26, title: "The Mahabharata for Children", author: "Kausalya Nandini", genre: "Mythology", price: 140 },
        { id: 27, title: "Tales of Panchatantra", author: "Vishnu Sharma", genre: "Folk Stories", price: 130 },
        { id: 28, title: "Jaya: An Illustrated Retelling of the Mahabharata", author: "Devdutt Pattanaik", genre: "Mythology", price: 220 },
        { id: 29, title: "Sita: An Illustrated Retelling of the Ramayana", author: "Devdutt Pattanaik", genre: "Mythology", price: 210 },
        { id: 30, title: "Business Sutra", author: "Devdutt Pattanaik", genre: "Business", price: 190 },
        { id: 31, title: "The Secret of the Nagas", author: "Amish Tripathi", genre: "Mythology", price: 220 },
        { id: 32, title: "Legend of Suheldev", author: "Amish Tripathi", genre: "Historical Fiction", price: 200 },
        { id: 33, title: "The Immortals of Meluha", author: "Amish Tripathi", genre: "Mythology", price: 230 },
        { id: 34, title: "Chanakya in You", author: "Radhakrishnan Pillai", genre: "Political Science", price: 180 },
        { id: 35, title: "Corporate Chanakya", author: "Radhakrishnan Pillai", genre: "Business", price: 170 },
        { id: 36, title: "The Accidental Prime Minister", author: "Sanjaya Baru", genre: "Political Biography", price: 190 },
        { id: 37, title: "India After Gandhi", author: "Ramachandra Guha", genre: "History", price: 250 },
        { id: 38, title: "Gita for Children", author: "Roopa Pai", genre: "Philosophy", price: 160 },
        { id: 39, title: "Chandamama Stories", author: "Multiple", genre: "Folk Stories", price: 140 },
        { id: 40, title: "Indian Mythology", author: "Devdutt Pattanaik", genre: "Mythology", price: 210 },
        { id: 41, title: "Tales of the Ramayana", author: "Devdutt Pattanaik", genre: "Mythology", price: 200 },
        { id: 42, title: "Stories from the Mahabharata", author: "Retold by Krishna Dharma", genre: "Mythology", price: 190 },
        { id: 43, title: "The Complete Works of Rabindranath Tagore", author: "Rabindranath Tagore", genre: "Poetry", price: 250 },
        { id: 44, title: "The Blue Umbrella", author: "Ruskin Bond", genre: "Fiction", price: 140 },
        { id: 45, title: "Rusty Series", author: "Ruskin Bond", genre: "Fiction", price: 130 },
        { id: 46, title: "The Room on the Roof", author: "Ruskin Bond", genre: "Fiction", price: 150 },
        { id: 47, title: "Train to Pakistan", author: "Khushwant Singh", genre: "Historical Fiction", price: 180 },
        { id: 48, title: "Delhi: A Novel", author: "Khushwant Singh", genre: "Historical Fiction", price: 200 },
        { id: 49, title: "Freedom at Midnight", author: "Larry Collins & Dominique Lapierre", genre: "History", price: 250 },
        { id: 50, title: "India: From Midnight to the Millennium", author: "Shashi Tharoor", genre: "History", price: 230 },
    ];

    // Upload only missing books
    const uploadMissingBooks = async () => {
        setUploading(true);
        try {
            const booksSnapshot = await getDocs(collection(db, "books"));
            const existingBookIds = booksSnapshot.docs.map(doc => doc.id);

            for (const book of staticBooks) {
                if (!existingBookIds.includes(String(book.id))) {
                    const bookRef = doc(db, "books", `${book.id}`);
                    await setDoc(bookRef, { ...book, isAvailable: true });
                }
            }

            console.log("Missing books uploaded!");
        } catch (err) {
            console.error("Error uploading books:", err);
        } finally {
            setUploading(false);
        }
    };

    useEffect(() => {
        const subscribeBooks = async () => {
            await uploadMissingBooks();

            const q = query(collection(db, "books"));
            const unsubscribe = onSnapshot(q, (snapshot) => {
                const booksData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setBooks(booksData);
            });

            return () => unsubscribe();
        };

        subscribeBooks();
    }, []);

    // Add book to cart
    const toggleCart = (book) => {
        if (cart.find((b) => b.id === book.id)) {
            // Remove if already in cart
            setCart(cart.filter((b) => b.id !== book.id));
        } else {
            setCart([...cart, book]);
        }
    };

    if (loading || uploading) {
        return (
            <div style={{ textAlign: "center", marginTop: "50px", fontSize: "1.5rem", color: "#0077cc" }}>
                {uploading ? "Uploading missing books..." : "Loading Menu..."}
            </div>
        );
    }

    return (
        <div style={{ minHeight: "100vh", width: "100vw", padding: "40px 20px", background: "#f5f7fa" }}>
            <header style={{ maxWidth: "1200px", margin: "0 auto 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1 style={{ color: "#0077cc" }}>📚 Book World Menu</h1>
                <div style={{ display: "flex", gap: "10px" }}>
                    <span style={{ fontWeight: "bold", color: "#212121" }}>Wallet: ₹{walletBalance}</span>
                    {cart.length > 0 && (
                        <button onClick={() => navigate("/payment")} style={btnGreen}>
                            Cart ({cart.length}) - Checkout
                        </button>
                    )}
                </div>
            </header>

            <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "30px", maxWidth: "1200px", margin: "0 auto" }}>
                {books.map(book => (
                    <div key={book.id} style={{ background: "#fff", padding: "25px", borderRadius: "16px", boxShadow: "0 8px 20px rgba(0,0,0,0.1)", textAlign: "center" }}>
                        <h3 style={{ color: "#0077cc" }}>{book.title}</h3>
                        <p><strong>Author:</strong> {book.author}</p>
                        <p><strong>Genre:</strong> {book.genre}</p>
                        <p style={{ marginTop: "10px", fontSize: "1.2rem", fontWeight: "bold", color: "#34A853" }}>Lease Cost: ₹{book.price}</p>
                        <p style={{ marginTop: "5px", fontWeight: "bold", color: book.isAvailable ? "#34A853" : "#D93025" }}>
                            {book.isAvailable ? "Available" : "Leased"}
                        </p>
                        {book.isAvailable && (
                            <button
                                onClick={() => toggleCart(book)}
                                style={{
                                    marginTop: "15px",
                                    padding: "10px 20px",
                                    borderRadius: "8px",
                                    border: "none",
                                    backgroundColor: cart.find((b) => b.id === book.id) ? "#FF9800" : "#4285F4",
                                    color: "#fff",
                                    fontWeight: "bold",
                                    cursor: "pointer"
                                }}
                            >
                                {cart.find((b) => b.id === book.id) ? "Remove from Cart" : "Add to Cart"}
                            </button>
                        )}
                    </div>
                ))}
            </section>
        </div>
    );
}

const btnBlue = { padding: "10px 20px", borderRadius: "8px", border: "none", backgroundColor: "#0077cc", color: "#fff", fontWeight: "bold", cursor: "pointer" };
const btnGreen = { ...btnBlue, backgroundColor: "#34A853" };
