import admin from "../config/firebaseAdmin.js";

const db = admin.firestore();

export const leaseBook = async (req, res) => {
    try {
        const { bookId, walletUsed } = req.body;
        const userId = req.user.uid; // Using uid from authMiddleware

        // 1. Get Book Data
        const bookRef = db.collection("books").doc(bookId);
        const bookDoc = await bookRef.get();

        if (!bookDoc.exists) {
            return res.status(404).json({ message: "Book not found" });
        }

        const bookData = bookDoc.data();

        // Check availability (optional if we want to allow multiple leases, but let's assume one at a time for simplicity)
        if (bookData.isAvailable === false) {
            return res.status(400).json({ message: "Book is currently unavailable" });
        }

        const price = bookData.price;
        let amountToPay = price - (walletUsed || 0);
        if (amountToPay < 0) amountToPay = 0;

        // 2. Get User Data for Wallet
        const userRef = db.collection("users").doc(userId);
        const userDoc = await userRef.get();

        if (!userDoc.exists) {
            // If user doc doesn't exist, we might need to initialize it or error out
            return res.status(404).json({ message: "User profile not found in database" });
        }

        const userData = userDoc.data();
        const currentWalletBalance = userData.walletBalance || 0;

        if (walletUsed > currentWalletBalance) {
            return res.status(400).json({ message: "Insufficient wallet balance" });
        }

        // 3. Perform Transaction
        await db.runTransaction(async (transaction) => {
            // Deduct wallet
            transaction.update(userRef, {
                walletBalance: currentWalletBalance - (walletUsed || 0)
            });

            // Mark book as unavailable (optional)
            transaction.update(bookRef, {
                isAvailable: false
            });

            // Create lease record
            const leaseRef = db.collection("leases").doc();
            transaction.set(leaseRef, {
                userId,
                bookId,
                amountPaid: amountToPay + (walletUsed || 0),
                walletUsed: walletUsed || 0,
                leasedAt: admin.firestore.FieldValue.serverTimestamp(),
                status: "active"
            });
        });

        res.json({ message: "Book leased successfully" });
    } catch (err) {
        console.error("❌ Lease error:", err);
        res.status(500).json({ message: "Server error" });
    }
};
