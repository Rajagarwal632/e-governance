import FacultyRecord from "../models/Faculty.js";

export const getReport = async (req, res) => {
  try {
    const records = await FacultyRecord.find({
      status: "Approved",
      iqacStatus: "Verified"
    });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
