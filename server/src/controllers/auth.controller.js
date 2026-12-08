import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Department from "../models/Department.js";
import { HttpError, asyncHandler } from "../middleware/error.middleware.js";
import {
  signAccess,
  signRefresh,
  setAuthCookies,
  clearAuthCookies,
} from "../utils/token.js";
import { env, isProd } from "../config/env.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MATRIC_RE = /^[A-Za-z0-9/]{6,}$/;

function publicUser(user, departmentName) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    matric: user.matric ?? null,
    department: departmentName ?? null,
  };
}

function issueSession(res, user) {
  setAuthCookies(
    res,
    { access: signAccess(user), refresh: signRefresh(user) },
    isProd,
  );
}

/**
 * POST /api/auth/signup
 * Students and lecturers self-register with any email.
 * body: { name, email, password, role: "student"|"lecturer", matric?, department }
 */
export const signup = asyncHandler(async (req, res) => {
  const body = req.body ?? {};
  const fields = {};

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const role = body.role;
  const matric =
    typeof body.matric === "string" && body.matric.trim()
      ? body.matric.trim().toUpperCase()
      : "";
  const department =
    typeof body.department === "string" ? body.department.trim() : "";

  if (name.length < 3)
    fields.name = "Enter your full name as it appears on your record.";
  if (!EMAIL_RE.test(email)) fields.email = "Enter a valid email address.";
  if (password.length < 8) fields.password = "Use at least 8 characters.";
  if (role !== "student" && role !== "lecturer")
    fields.role = "Choose student or lecturer.";
  if (!department) fields.department = "Choose your department.";
  if (role === "student") {
    if (!matric) fields.matric = "Enter your matric number, for example FUO/22/1234.";
    else if (!MATRIC_RE.test(matric))
      fields.matric = "Use only letters, numbers and slashes, e.g. FUO/22/1234.";
  }
  if (Object.keys(fields).length > 0) {
    throw new HttpError(400, "Check the highlighted fields.", fields);
  }

  const [emailTaken, matricTaken] = await Promise.all([
    User.exists({ email }),
    matric ? User.exists({ matric }) : Promise.resolve(null),
  ]);
  if (emailTaken) {
    fields.email = "An account with this email already exists.";
  }
  if (matricTaken) {
    fields.matric = "That matric number is already registered.";
  }
  if (Object.keys(fields).length > 0) {
    throw new HttpError(409, "Check the highlighted fields.", fields);
  }

  const dept = await Department.findOneAndUpdate(
    { name: department },
    { name: department },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashed,
    role,
    ...(matric ? { matric } : {}),
    department: dept._id,
  });

  issueSession(res, user);
  res.status(201).json({ user: publicUser(user, dept.name) });
});

/**
 * POST /api/auth/login
 * body: { identifier: email OR matric number, password }
 */
export const login = asyncHandler(async (req, res) => {
  const body = req.body ?? {};
  const identifier =
    typeof body.identifier === "string" ? body.identifier.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  const fields = {};
  if (!identifier) fields.identifier = "Enter your email or matric number.";
  if (!password) fields.password = "Enter your password.";
  if (Object.keys(fields).length > 0) {
    throw new HttpError(400, "Check the highlighted fields.", fields);
  }

  const byEmail = identifier.includes("@");
  const query = byEmail
    ? { email: identifier.toLowerCase() }
    : { matric: identifier.toUpperCase() };

  const user = await User.findOne(query)
    .select("+password")
    .populate("department", "name");

  const ok = user && (await bcrypt.compare(password, user.password));
  if (!ok) {
    throw new HttpError(401, "That email/matric and password do not match.", {
      password: "That email/matric and password do not match.",
    });
  }

  issueSession(res, user);
  res.json({
    user: publicUser(user, user.department?.name ?? null),
  });
});

/** POST /api/auth/logout */
export const logout = asyncHandler(async (req, res) => {
  clearAuthCookies(res, isProd);
  res.json({ ok: true });
});

/** GET /api/auth/me — requires valid access cookie (mounted behind requireAuth) */
export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.auth.id).populate("department", "name");
  if (!user) throw new HttpError(401, "Your account no longer exists.");

  res.json({ user: publicUser(user, user.department?.name ?? null) });
});
