import { verifyAccess, ACCESS_COOKIE } from "../utils/token.js";
import { HttpError, asyncHandler } from "./error.middleware.js";

/** Requires a valid access-token cookie; sets req.auth = { id, role }. */
export const requireAuth = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.[ACCESS_COOKIE];
  if (!token) throw new HttpError(401, "You are signed out.");

  let payload;
  try {
    payload = verifyAccess(token);
  } catch {
    throw new HttpError(401, "Your session expired. Sign in again.");
  }

  req.auth = { id: payload.sub, role: payload.role };
  next();
});
