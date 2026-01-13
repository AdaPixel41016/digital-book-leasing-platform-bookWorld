// src/routes/lease.routes.js
import express from "express";
import { db } from "../config/firebaseAdmin.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/lease", authMiddleware, async (req, res) => {
    const { bookId, walletUsed } = req.body;
    const userId = req.user.uid;

    try {
        await db.runTransaction(async (transaction) => {
            const userRef = db.collection("users").doc(userId);
            const bookRef = db.collection("books").doc(bookId);
            const leaseRef = db.collection("leases").doc(`${userId}_${bookId}_${Date.now()}`);

            const userSnap = await transaction.get(userRef);
            const bookSnap = await transaction.get(bookRef);

            if (!bookSnap.exists() || !bookSnap.data().isAvailable)
                throw new Error("Book not available");
            if (userSnap.data().walletBalance < walletUsed)
                throw new Error("Insufficient wallet balance");

            transaction.update(userRef, { walletBalance: userSnap.data().walletBalance - walletUsed });
            transaction.update(bookRef, { isAvailable: false });
            transaction.set(leaseRef, {
                userId,
                bookId,
                walletUsed,
                leasedAt: new Date().toISOString(),
                status: "active"
            });
        });


        res.status(200).json({ message: "Book leased successfully!" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

export default router;
