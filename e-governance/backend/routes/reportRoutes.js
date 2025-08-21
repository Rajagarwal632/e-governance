const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");

// GET all faculty records with statuses
router.get("/", async (req, res) => {
  try {
    const records = await Faculty.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
