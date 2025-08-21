import FacultyRecord from "../models/Faculty.js";

// Approve record
export const approveRecord = async (req, res) => {
  try {
    const record = await FacultyRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    record.status = "Approved";
    await record.save();
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reject record
export const rejectRecord = async (req, res) => {
  try {
    const record = await FacultyRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    record.status = "Rejected";
    await record.save();
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
