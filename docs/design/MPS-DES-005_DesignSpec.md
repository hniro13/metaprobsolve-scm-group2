# MPS-DES-005 Module & API Design Specification
**Project:** META ProbSolve! A Problem Solving System of FKMT Faculty
**CI ID:** MPS-DES-005 | **Version:** 1.1.0 | **Owner:** System/Security Architect
**Baseline:** v1.0.0-des (modified under CR-002 and CR-003 for v1.1.0)

## Revision History
| Version | Change | Author |
|---|---|---|
| 1.0.0 | Initial module and API design for Design Baseline v1.0.0-des | System/Security Architect |
| 1.1.0 | Added §9.2 PDF export (CR-002) and §9.1 query optimisation note (CR-003) | System/Security Architect |

## 1. Purpose
This document turns the architecture in the SDD (MPS-DES-004, version 4.0) into concrete modules, routes and data rules for the implementation in `src/`. Each section is referenced by the traceability matrix.

## 2. Module Map
| Layer (SDD ADV2) | Module | Folder | CI ID | Requirements |
|---|---|---|---|---|
| Business | Authentication & Account | `src/auth/` | MPS-SRC-001 | FR001, FR002 |
| Business | Problem Submission & Voting | `src/problem/` | MPS-SRC-002 | FR003, FR007 |
| Business | Collaborative Workspace | `src/workspace/` | MPS-SRC-003 | FR004 to FR006 |
| Business | Resource Repository | `src/repository/` | MPS-SRC-004 | FR008, FR009 |
| Business | Issue Tracking | `src/issue/` | MPS-SRC-005 | FR010 to FR013 |
| Business | Event & News | `src/event/` | MPS-SRC-006 | FR014 to FR017 |
| Business | Reporting & Dashboard | `src/report/` | MPS-SRC-007 | FR007, FR011, FR018 |
| Data | Data access | `src/db.js` | MPS-SRC-008 | All |

## 3. Authentication & Account Module
### 3.1 Login (FR002, UC002)
- **Route:** `POST /auth/login`
- **Flow:** normalise the **email only** (trim, lowercase) → find user → `bcrypt.compare(password, password_hash)` → create session with `userId` and `role`.
- The password must reach bcrypt **exactly as typed**. Passwords must contain upper- and lower-case letters (UC002 complexity rule).
- After 3 failed attempts the account is temporarily locked (UC002 AF1.2).
### 3.2 Role-Based Access (CR001 to CR017 constraints)
- `requireRole('admin')` protects admin-only actions (create account, remove workspace content, delete repository, delete issue, add/update/delete event & news). Otherwise HTTP 403.
### 3.3 Create Account (FR001, UC001)
- Admin only. Validates email format and password complexity (min 8 characters, upper, lower, number, special character). Duplicate email is rejected.

## 4. Problem Module
### 4.1 Submit Problem (FR003, CR003 constraint)
- Required format: title (5 to 150 characters), description, category from a fixed list. Input is sanitised before saving (QR002 data integrity).
### 4.2 Vote and Rate (FR007, QR005)
- One vote per user per problem (`UNIQUE(problem_id, user_id)`); vote is +1 or -1, rating is 1 to 5. Duplicate vote is rejected.

## 5. Collaborative Workspace Module (FR004 to FR006)
- Admin adds and removes content; users and admins can access. Files up to 20 MB (PDF, DOCX, PNG, JPG).

## 6. Resource Repository Module (FR008, FR009, QR006)
- Repository names must be unique. Each uploaded resource keeps a `version_no` that increases on re-upload.

## 7. Issue Module (FR010 to FR013)
- Users and admins can add, view and update issues; only admins can delete (CR013). Status values: Open, In Progress, Resolved, Closed.

## 8. Event & News Module (FR014 to FR017)
- Admin adds, updates and deletes; everyone can view, newest first.

## 9. Reporting & Dashboard Module
### 9.1 Problem Summary (dashboard)
- **Component:** `src/report/reportService.js` → `getProblemSummary()` returns each problem with its vote total and average rating.
- **CR-003 (v1.1.0):** the summary uses one `LEFT JOIN ... GROUP BY` query instead of one query per problem, supported by indexes on `problem_votes(problem_id)` and `problems(status)`.

### 9.2 Export Problem Report to PDF (FR018, added by CR-002)
- **Route:** `GET /report/problems/export` (logged-in users and admins)
- **Component:** `src/report/pdfExport.js` using `pdfkit` (MIT licence)
- **Flow:** controller calls `reportService.getProblemSummary()` → `pdfExport.build(summary)` → response with `Content-Type: application/pdf`.
- **Content:** report title, date generated, and a list of problems (title, category, status, vote total, average rating).
- **Security:** only problem data that is already public inside the system is exported; no email addresses or passwords (QR011).

## 10. Security Design
### 10.1 Password Storage
bcrypt with cost factor 10; plain-text passwords are never stored or logged (UC002 business rule).
### 10.2 Sessions
`express-session` with `httpOnly` cookies; sessions expire after 30 minutes of inactivity.
### 10.3 Data Protection (QR011)
All SQL is parameterised. Personal data is shown only to the owner and admins.

