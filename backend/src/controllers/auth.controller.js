import admin from "../config/firebaseAdmin.js";
import User from "../models/User.js";

// Verify Firebase token & create user if not exists
export const authenticateUser = async (req, res) => {
    try {
        const { authorization } = req.headers;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const token = authorization.split(" ")[1];
        const decodedToken = await admin.auth().verifyIdToken(token);

        let user = await User.findOne({ uid: decodedToken.uid });

        if (!user) {
            user = await User.create({
                uid: decodedToken.uid,
                name: decodedToken.name,
                email: decodedToken.email,
                walletBalance: 500, // initial credits
            });
        }

        res.status(200).json({ user });
    } catch (error) {
        console.error("Auth error:", error);
        res.status(401).json({ message: "Invalid token" });
    }
};
