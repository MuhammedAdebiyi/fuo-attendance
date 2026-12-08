import { z } from "zod";

export class HttpError extends Error {
  constructor(status, message, fields) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export function notFound(req, res) {
  res.status(404).json({ error: `Unknown endpoint: ${req.method} ${req.path}` });
}

/* eslint-disable no-unused-vars */
export function errorHandler(err, req, res, next) {
  // Zod validation → field-level errors the forms can render
  if (err instanceof z.ZodError) {
    const fields = {};
    for (const issue of err.issues) {
      fields[issue.path.join(".")] = issue.message;
    }
    return res
      .status(400)
      .json({ error: "Check the highlighted fields.", fields });
  }

  // Mongo duplicate key → 409 with the offending field
  if (err?.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "value";
    const message =
      field === "email"
        ? "An account with this email already exists."
        : `That ${field} is already registered.`;
    return res.status(409).json({ error: message, fields: { [field]: message } });
  }

  if (err instanceof HttpError) {
    return res
      .status(err.status)
      .json({ error: err.message, ...(err.fields ? { fields: err.fields } : {}) });
  }

  if (err?.name === "MongooseError" || err?.name === "MongoServerError") {
    console.error("[db]", err.message);
    return res.status(503).json({ error: "Database unavailable. Try again shortly." });
  }

  console.error("[unhandled]", err);
  res.status(500).json({ error: "Something went wrong on our side." });
}
