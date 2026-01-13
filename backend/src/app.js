import express from "express";
import cors from "cors";
import { authMiddleware } from "./middleware/authMiddleware.js";
import bookRoutes from "./routes/book.routes.js";
import leaseRoutes from "./routes/lease.routes.js";

// Create app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/books", bookRoutes);
app.use("/api/lease", leaseRoutes);

// Test route (protected)
app.get("/api/protected", authMiddleware, (req, res) => {
    res.json({
        message: "Backend connected successfully!",
        user: req.user
    });
});

export default app;
