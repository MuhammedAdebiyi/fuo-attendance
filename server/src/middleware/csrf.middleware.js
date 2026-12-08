import { env } from "../config/env.js";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

/**
 * Lightweight CSRF defence: state-changing requests must come from our own
 * origin. Cookies are SameSite=Lax on top of this, so browsers are covered
 * twice; this also catches subdomain/DNS-rebinding style confusion.
 */
export function originCheck(req, res, next) {
  if (SAFE_METHODS.has(req.method)) return next();

  const origin = req.headers.origin;
  if (!origin) return next(); // non-browser client (curl, tests)

  const allowed = env.CLIENT_URL.replace(/\/$/, "");
  if (origin.replace(/\/$/, "") !== allowed) {
    return res.status(403).json({ error: "Invalid request origin." });
  }
  next();
}
