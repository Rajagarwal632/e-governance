import FacultyRecord from "../models/Faculty.js";

// Verify record
export const verifyRecord = async (req, res) => {
  try {
    const record = await FacultyRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    record.iqacStatus = "Verified";
    await record.save();
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
