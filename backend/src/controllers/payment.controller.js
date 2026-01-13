import express from "express";
import { leaseBook } from "../controllers/lease.controller.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/lease", authMiddleware, leaseBook);

export default router;
