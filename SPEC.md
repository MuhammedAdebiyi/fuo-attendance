# FUO E-Attendance — Product & Security Specification

Living document. Captures every decision made so far so nothing is lost between sessions.
Stack: **Next.js 16 client · Express 5 API · MongoDB Atlas · web-only (no native app)**.

---

## 1. Locked decisions

| # | Decision |
|---|---|
| 1 | **Web-only for v1.** No Android/iOS app. Students scan with the phone browser camera. |
| 2 | **Separate Express API** (not Next.js route handlers) + Next.js client on different origins, proxied in dev via Next rewrite `/api/* → localhost:4000`. |
| 3 | **MongoDB Atlas free tier (M0)** for dev and demo. |
| 4 | **Any email at signup** — university or personal. Students and lecturers self-register; admins are provisioned by the attendance office. |
| 5 | **Security goal = "location-assisted attendance verification", NOT guaranteed physical presence.** A browser cannot cryptographically prove GPS is genuine (W3C spec makes no such guarantee). We make fraud *harder, detectable and auditable* — we do not claim it is impossible. |
| 6 | **Rejected scans are invisible to lecturers.** No roster entry, no count, no dashboard notification. Failures go to a separate `ScanAttempt` log, visible to admins only. |
| 7 | Build order: **auth first**, then lecturer class setup, then the attendance/QR/geofence loop. |

---

## 2. Roles

| Role | Signs up? | Can do |
|---|---|---|
| **Student** | Yes, self (email + matric + department) | Scan QR in class, see own percentages, request corrections |
| **Lecturer** | Yes, self (email + department) | Create classes, upload class rosters, start attendance sessions, see live roster |
| **Admin** | No — attendance office provisions | Manage departments/courses/lecturers, approve corrections, view reports + security attempts |
| **Super admin** | No — attendance office provisions | Manage admins, academic sessions/semesters, read audit logs |

---

## 3. Core lecturer flow (as specified by the user)

This is the sequence the whole product hangs on:

1. **Lecturer signs in** → lands on the lecturer dashboard.
2. **Lecturer creates a class** in the dashboard (course, level, hall, etc.).
3. **Lecturer uploads a file** (spreadsheet: **student names + matric numbers only**) into the class.
   → The system now has the **official roster** of students who *should* be enrolled in and attending that class. This roster is the source of truth for eligibility (Layer 4 below).
   → **Join key = matric number.** At scan time the logged-in student's matric is compared against this roster; the name column is for human checking only. Matric is normalized (trimmed, uppercased) on both upload and signup so `fuo/22/1234` and `FUO/22/1234` match. Students without accounts yet can still be on the roster — they match as soon as they register with that matric.
   → Parsing via `exceljs` (already a dependency) — `.xlsx`/`.csv`. Duplicate matric rows are deduped with a warning; rows that don't match an existing account are kept anyway (roster is independent of accounts).
4. **Inside the class**, the lecturer sees a **"Start attendance"** button.
5. Lecturer enters the **attendance label**, e.g. `"Week 1 attendance"`.
   → **The date is filled in automatically by the system** (never typed).
6. **The QR code starts** — rotating, signed, projected on the hall screen.
7. Students scan → verification layers run → accepted scans appear on the **live roster**; rejected scans appear nowhere on the lecturer's screen.

---

## 4. Student scan flow (all four layers must pass)

```
Lecturer starts session
  → server creates AttendanceSession (with hall location snapshot)
  → server issues signed QR token, rotates every 60s
        │
Student scans QR (browser camera, html5-qrcode)
  → server verifies token → issues 15s student-bound challenge
  → browser requests Geolocation (fresh: enableHighAccuracy, maximumAge 0)
  → POST coordinates + accuracy + timestamp + challengeId
        │
  Layer 1 — QR: signature valid, not expired, session active?
  Layer 2 — Geofence: Haversine distance ≤ hall radius (1,000 m configurable)?
  Layer 3 — Location integrity: accuracy ≤ 100 m, timestamp fresh (≤ 15 s)?
  Layer 4 — Eligibility: on the uploaded roster? not already recorded?
        │
   ALL PASS → create AttendanceRecord → lecturer's live roster updates
   ANY FAIL → 403, no record, ScanAttempt logged, lecturer sees NOTHING
```

### Geofence acceptance rules (accuracy-aware)

| Condition | Result |
|---|---|
| `distance + accuracy ≤ radius` | ✅ eligible |
| `distance − accuracy > radius` | ❌ reject `OUTSIDE_GEOFENCE` |
| boundary crossed by uncertainty / accuracy > 100 m | 🔄 retry location reading |
| timestamp older than 15 s | 🔄 retry (reject `LOCATION_STALE` if resubmitted) |
| permission denied / no fix | ❌ `LOCATION_UNAVAILABLE` |

**Never trust a client-computed distance.** The browser sends `latitude, longitude, accuracy, timestamp` only — Express computes the distance against the session's saved coordinates.

### GPS spoofing (honest position)

A determined student can fake browser GPS (mock location, dev tools). Web-only mitigations:

- 60 s rotating QR + 15 s single-use student-bound challenge → screenshot sharing mostly useless
- server-side geofence + accuracy/freshness checks → casual remote scanning blocked
- unique index → one record per student per session, ever
- rate limits on scan endpoints (already have `express-rate-limit`)
- `ScanAttempt` audit trail → repeated suspicious attempts visible to admins (impossible-travel heuristics later)
- **Out of scope for v1 (Stage 2, if ever):** native app + Play Integrity/App Attest, NFC/BLE checkpoints.

---

## 5. Data model changes required

| Collection | Change |
|---|---|
| **Hall** (new) | `name`, `code`, `location: GeoJSON Point [lng, lat]`, `geofenceRadiusMeters` (default 1000), `isActive` |
| **Class** (lecturer's class) | lecturer, course, level, hall, roster (embedded or via Enrollment), schedule |
| **Roster/Enrollment** | built from lecturer's uploaded file — `studentId`/matric + name, unique per class |
| **AttendanceSession** | `classId`, `label` (e.g. "Week 1 attendance"), `date` (auto-set), `locationSnapshot` (copied from hall at start — later hall edits don't affect live sessions), `geofenceRadiusMeters` snapshot, `status` |
| **QrToken** | signed token hash, session binding, redemption state, 65 s validity |
| **ScanAttempt** (new) | `studentId`, `attendanceSessionId`, `result: accepted\|rejected`, `reason` enum (`OUTSIDE_GEOFENCE`, `LOCATION_INACCURATE`, `LOCATION_STALE`, `LOCATION_UNAVAILABLE`, `QR_EXPIRED`, `QR_INVALID`, `NOT_ENROLLED`, `DUPLICATE_ATTEMPT`), `createdAt`. **No precise coordinates stored by default.** Admin-only. |
| **AttendanceRecord** | unchanged + **unique index (sessionId, studentId)** |

---

## 6. v1 security policy (config constants)

| Setting | Value |
|---|---|
| QR rotation | 60 s |
| QR validity | 65 s (clock-skew grace) |
| Challenge validity | 15 s, single-use, student-bound |
| Geofence radius | 1,000 m default, configurable per hall |
| Max GPS accuracy accepted | 100 m (tune after campus testing) |
| Location freshness | 15 s |
| Duplicate attendance | impossible (unique index) |
| Failed-attempt visibility | admins only |
| Lecturer roster updates | accepted scans only, polled every 5 s |
| Offline scanning | no automatic marking |

---

## 7. Build plan — where we are

### Phase 0 — Foundations ✅ done
- `server/.env` (secrets generated, `.env` gitignored), `env.js` zod-validated config, `db.js`, `app.js` + `server.js`
- Middleware: error handler (field-level 400s, Mongo 11000 → 409, DB-down → 503), `requireAuth` (JWT cookie), `requireRole`, origin-check CSRF, rate limits (global 300, auth 30)
- Models: `User`, `Department`. Token utils (15 m access + 7 d refresh, httpOnly, SameSite=Lax)
- `POST/GET /api/auth/{signup,login,logout,me}` — **smoke-tested green** (health, validation, CSRF 403, auth 401, DB-down 503)
- `seed.js` — 18 departments + 7 demo users (password `password123`)

### Phase 1 — Auth end-to-end ← **in progress**
- [x] Server auth endpoints (above) — smoke-tested: health, field validation, CSRF 403, auth 401, DB-down 503
- [x] Client: `lib/api.js` fetch wrapper + Next rewrite `/api/* → :4000` (proxy verified: validation + errors flow through)
- [x] Real signup/login forms wired (busy states, field-error mapping, error notices) + Student/Lecturer signup toggle (matric field only for students)
- [x] Dashboard shells for all four roles (glass header, /me session check, role guard, sign out) at `/student` `/lecturer` `/admin` `/superadmin`
- [x] Lint + build green (8 routes)
- [ ] **Blocked: Atlas SRV string pasted into `server/.env`**
- [ ] `npm run seed` → demo accounts in DB
- [ ] Verify full login → dashboard flow in the browser (needs DB)

### Phase 2 — Lecturer classes + roster upload
- Hall model with coordinates, Class CRUD in lecturer dashboard
- File upload → `exceljs` parse → roster upsert; reject bad files with row-level errors
- Class page showing roster + "Start attendance" button

### Phase 3 — Attendance loop + security (section 4/5/6)
- AttendanceSession + label/date form, signed rotating QR, projector view
- Student scan page: camera → challenge → geolocation → POST scan
- Server: 4-layer verification, `ScanAttempt` logging, live roster polling (5 s)
- Admin: security attempts report

### Phase 4 — Records, corrections, reports
- Student percentages per course, correction requests + admin approval, Excel exports (`exceljs`), audit log

### Phase 5 — Dashboards polish + admin/superadmin features
- Full admin/superadmin UIs, academic session/semester management

---

## 8. Open questions

- Hall coordinates: who registers them, and what are the real GPS points of FUO lecture halls? (Admin input needed; 1 km default until measured.)
- Should lecturers' classes be tied to a `CourseOffering` per semester, or created ad hoc per session? (Affects Phase 2 schema.)
- Roster file format: exact columns/template to give lecturers (name, matric, …?).
- Late threshold: how many minutes after session start = late?
