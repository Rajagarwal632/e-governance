// backend/routes/facultyRoutes.js
const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// ------------------- GET all faculty records -------------------
router.get("/", protect, async (req, res) => {
  try {
    const facultyRecords = await Faculty.find();
    res.json(facultyRecords);
  } catch (err) {
    console.error("Error fetching faculty:", err);
    res.status(500).json({ error: "Server error while fetching records" });
  }
});

// ------------------- POST new faculty record -------------------
// Before: only admin could add records
// Fix: allow both faculty and admin to add records
router.post("/", protect, authorizeRoles("faculty", "admin"), async (req, res) => {
  try {
    const { name, department, publications } = req.body;

    if (!name || !department || publications == null) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newFaculty = new Faculty({
      name,
      department,
      publications,
      createdBy: req.user.id, // tracks who added the record
    });

    await newFaculty.save();
    res.status(201).json(newFaculty);
  } catch (err) {
    console.error("Error adding faculty:", err);
    res.status(500).json({ error: "Server error while adding record" });
  }
});

// ------------------- DELETE faculty record -------------------
// Allow both admin and faculty (if they created the record) to delete
router.delete("/:id", protect, authorizeRoles("faculty", "admin"), async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);

    if (!faculty) {
      return res.status(404).json({ error: "Record not found" });
    }

    // If role is faculty → only allow delete if they created it
    if (req.user.role === "faculty" && faculty.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ error: "Not authorized to delete this record" });
    }

    await faculty.deleteOne();
    res.json({ message: "Record deleted successfully" });
  } catch (err) {
    console.error("Error deleting faculty:", err);
    res.status(500).json({ error: "Server error while deleting record" });
  }
});

module.exports = router;
