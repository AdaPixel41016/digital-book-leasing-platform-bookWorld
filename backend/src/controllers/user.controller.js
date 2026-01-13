import admin from "../config/firebaseAdmin.js";

const db = admin.firestore();

// Get logged-in user profile
export const getProfile = async (req, res) => {
    try {
        const userDoc = await db.collection("users").doc(req.user.uid).get();
        if (!userDoc.exists) {
            return res.status(404).json({ message: "Profile not found" });
        }
        res.status(200).json(userDoc.data());
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch profile" });
    }
};

// Get wallet balance
export const getWallet = async (req, res) => {
    try {
        const userDoc = await db.collection("users").doc(req.user.uid).get();
        if (!userDoc.exists) {
            return res.status(404).json({ message: "User not found" });
        }
        const userData = userDoc.data();
        res.json({ walletBalance: userData.walletBalance || 0 });
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch wallet" });
    }
};

// Update wallet (after payment / lease)
export const updateWallet = async (req, res) => {
    try {
        const { amount } = req.body;
        const userRef = db.collection("users").doc(req.user.uid);

        await db.runTransaction(async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists) {
                transaction.set(userRef, { walletBalance: amount });
            } else {
                const currentBalance = userDoc.data().walletBalance || 0;
                transaction.update(userRef, { walletBalance: currentBalance + amount });
            }
        });

        const updatedDoc = await userRef.get();
        res.json({ walletBalance: updatedDoc.data().walletBalance });
    } catch (err) {
        console.error("Wallet update error:", err);
        res.status(500).json({ message: "Wallet update failed" });
    }
};
