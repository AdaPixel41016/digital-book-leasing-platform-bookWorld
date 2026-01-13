// src/middleware/authMiddleware.js
import { adminAuth } from "../config/firebaseAdmin.js"; // <-- notice ../config/


export const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Authorization token missing" });
        }

        const token = authHeader.split(" ")[1];

        const decodedToken = await adminAuth.verifyIdToken(token); // <-- use adminAuth

        req.user = {
            uid: decodedToken.uid,
            email: decodedToken.email,
            name: decodedToken.name || decodedToken.displayName,
            picture: decodedToken.picture,
        };

        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error.message);
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
