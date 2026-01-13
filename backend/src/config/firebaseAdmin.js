// src/config/firebaseAdmin.js
import admin from "firebase-admin";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const serviceAccountPath = path.join(__dirname, "../../serviceAccountKey.json");

if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf8"));
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
    });
} else {
    // Fallback for Google Cloud environment (Cloud Run uses Application Default Credentials)
    admin.initializeApp();
}

// ✅ Export Firestore & Auth separately
export const db = admin.firestore();
export const adminAuth = admin.auth();

export default admin;
