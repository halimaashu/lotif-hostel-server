
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    department: { type: String, required: true },
    fatherName: { type: String, required: true },
    floor: { type: String, required: true },
    guardianMobile: { type: String, required: true },
    guardianName: { type: String, required: true },
    locationType: { type: String, enum: ["A", "B"], required: true },
    mobile: { type: String, required: true },
    motherName: { type: String, required: true },
    name: { type: String, required: true },
    photoUrl: { type: String, default: null },
    rollNumber: { type: String, required: true, unique: true },
    rollType: { type: String, enum: ["board", "student"], required: true },
    room: { type: String, required: true },
    semester: { type: String, required: true },
    session: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
