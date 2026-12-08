import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { env } from "./config/env.js";
import Department from "./models/Department.js";
import User from "./models/User.js";

const DEPARTMENTS = [
  "Computer Science",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biological Sciences",
  "Accounting",
  "Business Administration",
  "Economics",
  "Mass Communication",
  "Law",
  "Medicine and Surgery",
  "Nursing",
  "Microbiology",
  "Biochemistry",
  "Political Science",
  "Sociology",
  "English Language",
  "Islamic Studies",
];

const DEMO_PASSWORD = "password123";

const USERS = [
  { name: "Super Admin", email: "superadmin@fuo.edu.ng", role: "superadmin", department: "Computer Science" },
  { name: "Attendance Office", email: "admin@fuo.edu.ng", role: "admin", department: "Computer Science" },
  { name: "Dr. A. Ogunleye", email: "a.ogunleye@fuo.edu.ng", role: "lecturer", department: "Computer Science" },
  { name: "Dr. B. Adeyemi", email: "b.adeyemi@fuo.edu.ng", role: "lecturer", department: "Mathematics" },
  { name: "Aisha Bello", email: "aisha.bello@fuo.edu.ng", role: "student", matric: "FUO/22/1234", department: "Computer Science" },
  { name: "Tunde Adebayo", email: "tunde.adebayo@fuo.edu.ng", role: "student", matric: "FUO/22/0876", department: "Computer Science" },
  { name: "Chidera Okafor", email: "chidera.okafor@fuo.edu.ng", role: "student", matric: "FUO/23/0451", department: "Accounting" },
];

async function seed() {
  console.log(`Connecting to ${env.MONGODB_URI.replace(/:\/\/[^@]*@/, "://***@")} …`);
  await mongoose.connect(env.MONGODB_URI);

  // Departments (idempotent upserts)
  for (const name of DEPARTMENTS) {
    await Department.findOneAndUpdate({ name }, { name }, { upsert: true, setDefaultsOnInsert: true });
  }
  console.log(`✓ ${DEPARTMENTS.length} departments ready`);

  const hash = await bcrypt.hash(DEMO_PASSWORD, 10);
  for (const spec of USERS) {
    const dept = await Department.findOne({ name: spec.department });
    await User.findOneAndUpdate(
      { email: spec.email },
      {
        name: spec.name,
        email: spec.email,
        password: hash,
        role: spec.role,
        ...(spec.matric ? { matric: spec.matric } : {}),
        department: dept?._id,
      },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }

  console.log(`✓ ${USERS.length} demo accounts ready — password for all: ${DEMO_PASSWORD}\n`);
  console.table(
    USERS.map((u) => ({
      role: u.role,
      login: u.email,
      matric: u.matric ?? "—",
      name: u.name,
    })),
  );

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch((err) => {
  console.error("✗ Seed failed:\n ", err.message);
  process.exit(1);
});
