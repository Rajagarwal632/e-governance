const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");
const { protect, authorizeRoles } = require("../middleware/authMiddleware"); // ✅ import correctly

// GET all faculty records (any logged-in user can view)
router.get("/", protect, async (req, res) => {
  try {
    const records = await Faculty.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST new faculty record (only admin can add)
router.post("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const { name, department, publications } = req.body;

    if (!name || !department || publications == null) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newFaculty = new Faculty({ name, department, publications });
    await newFaculty.save();

    res.status(201).json(newFaculty);
  } catch (err) {
    console.error("Error adding faculty:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
