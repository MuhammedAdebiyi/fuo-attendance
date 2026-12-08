// Small fetch wrapper for the Express API (proxied via /api/* rewrite).
// Always sends cookies; throws ApiError with server-provided field errors.

export class ApiError extends Error {
  constructor(message, { status = 0, fields = {} } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

export async function api(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Cannot reach the server. Is the API running on port 4000?");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(data.error || "Something went wrong.", {
      status: res.status,
      fields: data.fields || {},
    });
  }
  return data;
}

const HOME = {
  student: "/student",
  lecturer: "/lecturer",
  admin: "/admin",
  superadmin: "/superadmin",
};

/** Dashboard home for a role (fallback: sign-in page). */
export function roleHome(role) {
  return HOME[role] || "/login";
}
