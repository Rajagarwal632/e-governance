const mongoose = require("mongoose");

const FacultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  department: { type: String, required: true },
  publications: { type: Number, required: true },
  status: { type: String, default: "Pending" }, // HOD status
  iqacStatus: { type: String, default: "Pending" }, // IQAC status
});

module.exports = mongoose.model("Faculty", FacultySchema);
