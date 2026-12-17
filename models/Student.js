const mongoose = require("mongoose");

// Bangladesh mobile number: 01XXXXXXXXX (11 digit)
// Frontend er BD_MOBILE_REGEX er shathe mil kore nio
const BD_MOBILE_REGEX = /^01[3-9]\d{8}$/;

const studentSchema = new mongoose.Schema(
  {
    department: {
      type: String,
      required: true,
      trim: true,
    },

    // Optional parent information
    fatherName: {
      type: String,
      trim: true,
      default: "",
    },

    fatherMobile: {
      type: String,
      default: "",
    },

    motherName: {
      type: String,
      trim: true,
      default: "",
    },

    motherMobile: {
      type: String,
      default: "",
    },

    // Room information
    floor: {
      type: String,
      required: true,
      enum: ["0", "1", "2", "3", "4"],
    },

    locationType: {
      type: String,
      required: true,
      enum: ["A", "B", "corridor"],
    },

    // Optional guardian information
    guardianName: {
      type: String,
      trim: true,
      default: "",
    },

    guardianMobile: {
      type: String,
      default: "",
    },

    // Student contact
    mobile: {
      type: String,
      required: true,
    },

    // Emergency contact (ekhon REQUIRED)
    emergencyMobile: {
      type: String,
      required: [true, "Emergency mobile number is required."],
      trim: true,
      match: [
        BD_MOBILE_REGEX,
        "Enter a valid 11-digit emergency mobile number, e.g. 01712345678.",
      ],
    },

    // Optional information
    birthOrNid: {
      type: String,
      default: "",
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    photoUrl: {
      type: String,
      default: null,
    },

    rollNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    rollType: {
      type: String,
      required: true,
      enum: ["board", "class"],
    },

    room: {
      type: String,
      required: true,
    },

    semester: {
      type: String,
      required: true,
    },

    session: {
      type: String,
      required: true,
    },

    shift: {
      type: String,
      required: true,
      enum: ["Morning", "Day"],
    },

    bloodGroup: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);