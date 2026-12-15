# MPS-TST-001 Test Case Specification
**Project:** META ProbSolve! | **CI ID:** MPS-TST-001 | **Version:** 1.1.0 | **Owner:** QA Lead
**Automated tests:** `tests/` (MPS-TST-002), run by GitHub Actions on every Pull Request

## Revision History
| Version | Change | Author |
|---|---|---|
| 1.0.0 | Initial test cases for Product Baseline v1.0.0-prod | QA Lead |
| 1.1.0 | Added TC-03 (CR-001), TC-11 (CR-002) and TC-12 (CR-003) | QA Lead |

## Test Cases
| TC ID | Requirement | Description | Expected result | Type | Automated test |
|---|---|---|---|---|---|
| TC-01 | FR002 | Login with valid email and password | Login successful, dashboard opens | Functional | auth.test.js |
| TC-02 | FR002, UC002 | Login with wrong password; 3 failed attempts | Error message; account locked after 3 attempts | Functional (negative) | auth.test.js |
| TC-03 | FR002, CR-001 | Login with a valid password that has upper-case letters (e.g. Meta@2026) | Login successful; lower-case version rejected | Regression | login-case.test.js |
| TC-04 | CR001-CR017 constraints | Normal user tries an admin-only action (delete issue) | HTTP 403 "not authorized" | Security | role.test.js |
| TC-05 | FR001 | Admin creates an account with invalid email / weak password | Account rejected with error | Functional | account.test.js |
| TC-06 | FR003, QR002 | Submit problem in required format; missing title; HTML tags | Valid problem saved; invalid rejected; tags removed | Functional | problem.test.js |
| TC-07 | FR007, QR005 | User votes on a problem twice | First vote saved; second vote rejected | Functional | problem.test.js |
| TC-08 | FR004-FR006 | Admin adds/removes workspace content; user opens workspace | Admin succeeds; user can view only | Functional | Manual |
| TC-09 | FR008, FR009, QR006 | Create repository with a duplicate name; upload .exe | Both rejected | Functional | repository.test.js |
| TC-10 | FR010-FR012 | Add and update an issue with valid / invalid status | Valid update saved; invalid status rejected | Functional | issue.test.js |
| TC-11 | FR018, CR-002 | Export problem summary report to PDF | Valid PDF downloaded | Functional | pdf.test.js |
| TC-12 | QR010, CR-003 | Problem summary with 500 problems | Loads with one database query, under 3 seconds | Performance | performance.test.js |
| TC-13 | FR014-FR017 | Admin adds/updates/deletes event; user views events | Admin succeeds; user can only view | Functional | Manual |
| TC-14 | FR002, UC002 | Inspect stored password | Stored as bcrypt hash | Security | auth.test.js |
| TC-15 | FR007, FR011 | Open problem summary dashboard | Each problem shows vote total and average rating | Functional | report.test.js |

## Entry and Exit Criteria
- **Entry:** code merged into `develop` (Controlled Library) and the GitHub Actions run is green.
- **Exit:** all test cases pass; any failure is raised as a Change Request before release.

## Test Execution Record
| TC ID | Result | Tested by | Date | Notes |
|TC-01 to TC-07, TC-09 to TC-12, TC-14, TC-15|PASS|Farysha|16/12/2026|Automated: 26/26 tests, 10/10 suites passed, Actions run #__|
| TC-08, TC-13 |Not executed |Farysha |16/12/2026 |Manual UI tests; no deployed test server. Access rules covered by TC-04 |
