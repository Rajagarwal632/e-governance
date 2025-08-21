const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");

// Verify faculty record (only if HOD approved)
router.put("/verify/:id", async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    if (!faculty) return res.status(404).json({ error: "Record not found" });
    if (faculty.status !== "Approved")
      return res.status(400).json({ error: "HOD approval required" });

    faculty.iqacStatus = "Verified";
    const updated = await faculty.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
