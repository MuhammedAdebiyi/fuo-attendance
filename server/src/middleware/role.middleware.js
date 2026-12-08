import { HttpError } from "./error.middleware.js";

/** Guards routes: requireRole("lecturer", "admin") etc. Use after requireAuth. */
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.auth) return next(new HttpError(401, "You are signed out."));
    if (!roles.includes(req.auth.role)) {
      return next(new HttpError(403, "Your account cannot do that."));
    }
    next();
  };
}
