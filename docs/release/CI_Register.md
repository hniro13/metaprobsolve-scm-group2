# Configuration Item (CI) Register — Meta ProbSolve! System

## 1. CI Identification & Naming Convention
Every Configuration Item (CI) in the **Meta ProbSolve! System** follows a standardized naming convention across all three System Library tiers (`main`, `develop`, `feature/*`):

* **CI ID Format:** `CI-[CATEGORY]-[NUMBER]` (`REQ`, `DES`, `SRC`, `DB`, `CFG`, `TST`, `DOC`)
* **File Naming Format:** `MPS-[CATEGORY]-[NNN]_[Name].[ext]`

## 2. CI Versioning Convention
All CIs adhere to **Semantic Versioning (`MAJOR.MINOR.PATCH`)**:
* **`v1.0.0`**: Initial approved and frozen baseline versions (`v1.0.0-req`, `v1.0.0-des`, `v1.0.0-prod`).
* **`v1.0.1` (PATCH)**: Critical defect hotfix (`CR-001` updates `authService.js`).
* **`v1.1.0` (MINOR)**: Approved feature and performance enhancements (`CR-002` and `CR-003`).

---

## 3. Master Configuration Item (CI) Listing

| CI ID | CI Name | Category | Repository File Path | Owner | Initial Version | Baseline Tag | Current Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CI-REQ-001** | Software Requirements Specification (SRS) | Requirement | `/docs/requirements/MPS-REQ-001_SRS.pdf` | Shahid (PM) | `v1.0.0` | `v1.0.0-req` | Baselined (Frozen) |
| **CI-REQ-002** | Functional & Quality Requirements List (`FR001–FR017`, `QR001–QR012`) | Requirement | `/docs/requirements/MPS-REQ-002_RequirementsList.md` | Shahid (PM) | `v1.0.0` | `v1.0.0-req` | Baselined (`CR-002` target) |
| **CI-DES-001** | System Architecture Diagram | Design | `/docs/design/MPS-DES-001_Architecture.png` | Aisyah (SA) | `v1.0.0` | `v1.0.0-des` | Baselined (Frozen) |
| **CI-DES-002** | Entity Relationship Diagram (ERD) | Design | `/docs/design/MPS-DES-002_ERD.png` | Aisyah (SA) | `v1.0.0` | `v1.0.0-des` | Baselined (Frozen) |
| **CI-DES-003** | System Use Case Diagram | Design | `/docs/design/MPS-DES-003_UseCase.png` | Aisyah (SA) | `v1.0.0` | `v1.0.0-des` | Baselined (`CR-002` target) |
| **CI-DES-004** | Software Design Description (SDD) | Design | `/docs/design/MPS-DES-004_SDD.pdf` | Aisyah (SA) | `v1.0.0` | `v1.0.0-des` | Baselined (Frozen) |
| **CI-DES-005** | Detailed Design Specification | Design | `/docs/design/MPS-DES-005_DesignSpec.md` | Aisyah (SA) | `v1.0.0` | `v1.0.0-des` | Baselined (`CR-002` target) |
| **CI-SRC-001** | Authentication & Password Verification Service | Source Code | `/src/auth/authService.js` | Hadi (LD) | `v1.0.0` | `v1.0.0-prod` | Baselined (`CR-001` target) |
| **CI-SRC-002** | Problem Summary & Reporting Service | Source Code | `/src/report/reportService.js` | Hadi (LD) | `v1.0.0` | `v1.0.0-prod` | Baselined (`CR-002`/`CR-003` target) |
| **CI-SRC-003** | PDF Report Export Module | Source Code | `/src/report/pdfExport.js` | Hadi (LD) | `v1.1.0` | `v1.1.0-prod` | Added via `CR-002` |
| **CI-DB-001** | Relational Database Schema & Indexes | Database | `/database/MPS-DB-001_schema.sql` | Hadi (LD) | `v1.0.0` | `v1.0.0-prod` | Baselined (`CR-003` target) |
| **CI-CFG-001** | GitHub Actions CI/CD Workflow & Lint Configuration | Configuration | `/.github/workflows/ci.yml` | Hadi (LD) & Farysha (QA) | `v1.0.0` | `v1.0.0-prod` | Active / Automated |
| **CI-TST-001** | Master QA Test Plan & Regression Test Cases | Test Document | `/docs/testing/MPS-TST-001_TestCases.md` | Farysha (QA) | `v1.0.0` | `v1.0.0-prod` | Baselined (`CR-002` target) |
