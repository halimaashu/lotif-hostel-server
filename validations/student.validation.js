const { z } = require("zod");

const optionalString = z.string().optional().or(z.literal(""));

const optionalMobile = z
  .string()
  .regex(/^01[3-9]\d{8}$/, "Invalid Bangladeshi mobile number")
  .optional()
  .or(z.literal(""));

const studentSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),

  department: z.string().trim().min(1, "Department is required"),

  semester: z.string().trim().min(1, "Semester is required"),

  shift: z.enum(["Morning", "Day"], {
    errorMap: () => ({ message: "Shift must be Morning or Day" }),
  }),

  bloodGroup: z.enum(
    ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    {
      errorMap: () => ({ message: "Blood group is required or invalid" }),
    }
  ),

  session: z.string().trim().min(1, "Session is required"),

  rollNumber: z.string().trim().min(1, "Roll number is required"),

  rollType: z.enum(["board", "class"], {
    errorMap: () => ({ message: "Roll type must be board or class" }),
  }),

  floor: z.enum(["0", "1", "2", "3", "4"]),

  locationType: z.enum(["A", "B", "corridor"]),

  room: z.string().trim().min(1, "Room is required"),

  mobile: z
    .string()
    .regex(/^01[3-9]\d{8}$/, "Invalid Bangladeshi mobile number"),

  // Student emergency contact (ekhon REQUIRED)
  emergencyMobile: z
    .string()
    .trim()
    .min(1, "Emergency mobile number is required")
    .regex(/^01[3-9]\d{8}$/, "Invalid Bangladeshi mobile number"),

  // Optional parent information
  fatherName: optionalString,

  motherName: optionalString,

  fatherMobile: optionalMobile,

  motherMobile: optionalMobile,

  // Optional guardian information
  guardianName: optionalString,

  guardianMobile: optionalMobile,

  birthOrNid: optionalString,

  photoUrl: z.string().url("Invalid photo URL").nullable().optional(),
});

module.exports = studentSchema;