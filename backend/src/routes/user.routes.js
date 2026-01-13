import express from "express";
import db from "../config/firestore.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, async (req, res) => {
    const userId = req.user.uid;

    try {
        const userDoc = await db.collection("users").doc(userId).get();

        if (!userDoc.exists) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(userDoc.data());
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
