# MPS-DOC-001 Release Notes
**Project:** META ProbSolve! | **CI ID:** MPS-DOC-001 | **Version:** 1.1.0 | **Owner:** Configuration Manager

## v1.1.0 (tag v1.1.0-prod)
**Release date:** (fill in)

### Changes
| CR | Change | Type |
|---|---|---|
| CR-001 | Fixed login rejecting valid passwords that contain upper-case letters (also released as hotfix v1.0.1) | Defect fix |
| CR-002 | New: export problem summary report to PDF (FR018) | New feature |
| CR-003 | Faster problem summary: single JOIN query + database indexes | Performance |

### Not included
| CR | Decision |
|---|---|
| CR-004 AI auto-answer chatbot | Deferred by CCB to v2.0 planning |

### Updated configuration items
MPS-REQ-002, MPS-DES-003, MPS-DES-005, MPS-SRC-001, MPS-SRC-007, MPS-CFG-001, MPS-DB-001, MPS-TST-001, MPS-TST-002, MPS-DOC-001

### Test results
- All unit tests passed (see GitHub Actions run #__)
- Regression test cases TC-01 to TC-15: passed

---

## v1.0.0 (Product Baseline v1.0.0-prod)
- First release: account, problem, workspace, repository, issue, event and reporting modules.
