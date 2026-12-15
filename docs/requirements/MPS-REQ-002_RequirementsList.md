# MPS-REQ-002 Requirements List
**Project:** META ProbSolve! | **CI ID:** MPS-REQ-002 | **Version:** 1.1.0 | **Owner:** Project Manager
**Source:** MPS-REQ-001 Software Requirement Specification (SRS) version 1.0

## Revision History
| Version | Change | Author |
|---|---|---|
| 1.0.0 | Requirement list extracted from SRS v1.0 for Requirement Baseline v1.0.0-req | Project Manager |
| 1.1.0 | Added FR018 (PDF export) approved by CCB under CR-002 | Project Manager |

This list is the controlled, version-tracked copy of the requirements in the SRS. Any new or changed requirement must come through an approved Change Request.

## Functional Requirements
| FR ID | Requirement | Actor | Constraint |
|---|---|---|---|
| FR001 | Create User Account | Admin | CR001 |
| FR002 | Login | User, Admin | CR002 |
| FR003 | Submit Problem | User, Admin | CR003 |
| FR004 | Add Collaborative Workspace | Admin | CR004 |
| FR005 | Remove Collaborative Workspace | Admin | CR005 |
| FR006 | Access Collaborative Workspace | User, Admin | CR006 |
| FR007 | Vote and Rate Submitted Problem | User, Admin | CR007 |
| FR008 | Create Resources Repository | User, Admin | CR008 |
| FR009 | Delete Resources Repository | Admin | CR009 |
| FR010 | Add issues | User, Admin | CR010 |
| FR011 | View issues | User, Admin | CR011 |
| FR012 | Update issues | User, Admin | CR012 |
| FR013 | Delete issues | Admin | CR013 |
| FR014 | Add event and news | Admin | CR014 |
| FR015 | Delete event and news | Admin | CR015 |
| FR016 | Update event and news | Admin | CR016 |
| FR017 | View event and news | User, Admin | CR017 |
| FR018 | Export problem summary report to PDF (added by CR-002) | User, Admin | - |

## Quality Requirements
| QR ID | Quality requirement | Related FR |
|---|---|---|
| QR001 | Login response time below 2 seconds | FR002 |
| QR002 | Data integrity for submitted problems | FR003 |
| QR003 | 99.9% uptime of collaborative workspace | FR004-FR006 |
| QR004 | Secure access to collaborative workspace | FR004-FR006 |
| QR005 | Accurate tracking of votes and ratings | FR007 |
| QR006 | Data security and version control for repository | FR008-FR009 |
| QR007 | Issues updated within 5 seconds | FR010-FR012 |
| QR008 | Secure deletion of issues, events and news | FR013, FR015 |
| QR009 | Consistent UI for events and news | FR014, FR016, FR017 |
| QR010 | Scalable to 10,000 concurrent users | All |
| QR011 | Follow data privacy regulations | All |
| QR012 | Recover from critical failure within 1 hour | All |
