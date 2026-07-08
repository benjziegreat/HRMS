# HRMS1 — Human Resource Management System

Angular admin (Tailwind CSS) frontend + PHP/PDO backend on MySQL.

## Structure

- `frontend/` — Angular 21 app, Tailwind CSS v4 admin theme, standalone components, lazy-loaded routes.
- `backend/` — PHP 5.6-compatible REST endpoints (PDO), served by AppServ/Apache via the `C:\AppServ\www\HRMS` junction to this folder.
- `database/schema.sql` — Full `HRMS1` MySQL schema + seed data (2 demo employees).

## Run it

1. Start Apache + MySQL (AppServ).
2. `cd frontend && npm install && npm start` (or `ng serve`) — serves on `http://localhost:4200`.
3. Backend is reachable at `http://localhost/HRMS` via the junction to `backend/`.

Default login: `admin` / `password` (or `jdoe` / `password`).

## Database

- Database: `HRMS1` on `localhost`.
- App connects as the scoped MySQL user `hrms1_app` (see `backend/config/db.php`) — not `root`.
- Re-import schema: `mysql -u root -p < database/schema.sql`.

## Wired to real data vs. placeholder

Login and **Basic Information** call the PHP API and read/write the `employees` table. Every other menu page (Attendance, Payroll, Added Profile, etc.) renders with realistic sample data against the full `HRMS1` schema so the UI/UX is complete — wire each up to its own endpoint the same way as `backend/profile/basic-information.php` when ready.

## Notes

- Apache runs PHP 5.6 (`php5_module`) — backend code avoids `??`, scalar type hints, and trailing commas in calls (all PHP 7+ only).
- CORS in `backend/config/cors.php` allow-lists `localhost:4200`/`localhost:4300` (add more dev ports there if needed).
