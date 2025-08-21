import FacultyRecord from "../models/Faculty.js";

// Add Faculty Record
export const addFacultyRecord = async (req, res) => {
  try {
    const { facultyName, subject, achievements, department } = req.body;

    const record = new FacultyRecord({
      facultyName,
      subject,
      achievements,
      department,
      createdBy: req.user.id, // From JWT middleware
    });

    await record.save();
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all faculty records
export const getFacultyRecords = async (req, res) => {
  try {
    const records = await FacultyRecord.find();
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Faculty Record
export const updateFacultyRecord = async (req, res) => {
  try {
    const record = await FacultyRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    Object.assign(record, req.body);
    await record.save();
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
