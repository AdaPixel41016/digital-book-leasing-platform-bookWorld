import admin from "../config/firebaseAdmin.js";

const db = admin.firestore();

// Get all books (Menu page)
export const getAllBooks = async (req, res) => {
    try {
        const snapshot = await db.collection("books").where("isAvailable", "==", true).get();
        const books = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(books);
    } catch (err) {
        console.error("Fetch books error:", err);
        res.status(500).json({ message: "Failed to fetch books" });
    }
};

// Lease a book (Redirected to lease controller logic or adapted here)
// Note: We already updated lease.controller.js which seems to handle this better.
// I will keep this here but favor the separate lease controller if preferred.
export const leaseBook = async (req, res) => {
    // This is a duplicate of the one in lease.controller.js
    // Let's keep it consistent or just point to it.
    res.status(501).json({ message: "Please use the /api/lease endpoint" });
};
