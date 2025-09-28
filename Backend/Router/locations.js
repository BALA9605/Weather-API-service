import express from "express";
import { geocodeLocation } from "../services/geocode.js";

const router = express.Router();

router.get("/search", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: "Query required" });

    const results = await geocodeLocation(q);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to search locations" });
  }
});

export default router;
