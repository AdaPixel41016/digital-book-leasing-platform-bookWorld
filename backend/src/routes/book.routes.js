import express from "express";
import admin from "../config/firebaseAdmin.js";
import { authMiddleware } from "../middleware/authMiddleware.js"; // ✅ Named import

const router = express.Router();
const db = admin.firestore();

/**
 * ----------------------------------------
 * POST /api/books
 * Add a new book (Admin / Protected)
 * ----------------------------------------
 */
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, author, genre, price } = req.body;

        if (!title || !price) {
            return res.status(400).json({
                message: "Title and price are required",
            });
        }

        const bookRef = await db.collection("books").add({
            title,
            author: author || "Unknown",
            genre: genre || "General",
            price, // lease cost
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        return res.status(201).json({
            message: "Book added successfully",
            bookId: bookRef.id,
        });

    } catch (error) {
        console.error("❌ Add book error:", error);
        return res.status(500).json({
            message: "Failed to add book",
        });
    }
});

/**
 * ----------------------------------------
 * GET /api/books
 * Fetch books (ONLY title + lease cost)
 * ----------------------------------------
 */
router.get("/", async (req, res) => {
    try {
        const snapshot = await db.collection("books").get();

        const books = snapshot.docs.map(doc => ({
            id: doc.id,
            title: doc.data().title,
            price: doc.data().price, // lease cost
        }));

        return res.json(books);

    } catch (error) {
        console.error("❌ Fetch books error:", error);
        return res.status(500).json({
            message: "Failed to fetch books",
        });
    }
});

export default router;
