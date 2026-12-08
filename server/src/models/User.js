import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ["student", "lecturer", "admin", "superadmin"],
      default: "student",
    },
    // Students only; sparse so lecturers/admins can omit it.
    matric: { type: String, unique: true, sparse: true, uppercase: true, trim: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
  },
  { timestamps: true },
);

export default mongoose.models.User || mongoose.model("User", userSchema);
