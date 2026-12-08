import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const ACCESS_TTL = "15m";
const REFRESH_TTL = "7d";
export const ACCESS_COOKIE = "fuo_at";
export const REFRESH_COOKIE = "fuo_rt";

export function signAccess(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, env.JWT_SECRET, {
    expiresIn: ACCESS_TTL,
  });
}

export function signRefresh(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role },
    env.JWT_REFRESH_SECRET,
    { expiresIn: REFRESH_TTL },
  );
}

export function verifyAccess(token) {
  return jwt.verify(token, env.JWT_SECRET);
}

export function verifyRefresh(token) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET);
}

function baseCookies(isProd) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
  };
}

export function setAuthCookies(res, { access, refresh }, isProd) {
  const base = baseCookies(isProd);
  res.cookie(ACCESS_COOKIE, access, { ...base, maxAge: 15 * 60 * 1000 });
  res.cookie(REFRESH_COOKIE, refresh, {
    ...base,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/api/auth",
  });
}

export function clearAuthCookies(res, isProd) {
  const base = baseCookies(isProd);
  res.clearCookie(ACCESS_COOKIE, base);
  res.clearCookie(REFRESH_COOKIE, { ...base, path: "/api/auth" });
}
