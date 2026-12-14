
const { z } = require("zod");

const studentSchema = z.object({
  department: z.string().min(1),
  fatherName: z.string().min(1),
  floor: z.string().min(1),
  guardianMobile: z.string().regex(/^01[3-9]\d{8}$/),
  guardianName: z.string().min(1),
  locationType: z.enum(["A", "B"]),
  mobile: z.string().regex(/^01[3-9]\d{8}$/),
  motherName: z.string().min(1),
  name: z.string().min(1),
  photoUrl: z.string().url().nullable().optional(),
  rollNumber: z.string().min(1),
  rollType: z.enum(["board", "student"]),
  room: z.string().min(1),
  semester: z.string().min(1),
  session: z.string().min(1),
});

module.exports = studentSchema;
