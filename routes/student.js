
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const studentSchema = require("../validations/student.validation");

router.post("/students", async (req, res) => {
  try {
    // Validate frontend data
    const validation = studentSchema.safeParse(req.body);
    

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten(),
      });
    }

    // Save student in MongoDB
    const student = await Student.create(validation.data);

    return res.status(201).json({
      success: true,
      message: "Student registered successfully",
      data: student,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This roll number already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});
router.patch("/students/:id", async (req, res) => {
  try {
    const validation = studentSchema.partial().safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten(),
      });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      validation.data,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update student",
    });
  }
});
router.delete("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete student",
    });
  }
});
router.get("/students", async (req, res) => {
  try {
    const {
      search,
      department,
      semester,
      session,
      floor,
      room,
      locationType,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    // Search by name, roll number, or mobile
    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { rollNumber: { $regex: escapedSearch, $options: "i" } },
        { mobile: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    // Filters
    if (department) filter.department = department;
    if (semester) filter.semester = semester;
    if (session) filter.session = session;
    if (floor) filter.floor = floor;
    if (room) filter.room = room;
    if (locationType) filter.locationType = locationType;

    // Pagination
    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.min(100, Math.max(1, Number(limit) || 10));
    const skip = (currentPage - 1) * perPage;

    const [students, totalStudents] = await Promise.all([
      Student.find(filter)
        .skip(skip)
        .limit(perPage)
        .sort({ createdAt: -1 }),

      Student.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      totalStudents,
      currentPage,
      totalPages: Math.ceil(totalStudents / perPage),
      data: students,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;