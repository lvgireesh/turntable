# TableTurn — Decision Log

**Project:** TableTurn, Release 1.0  
**Client:** Nawabi Dastarkhwan Foods Pvt. Ltd.  
**Design reference:** TableTurn - Design Proposal (v1.1)  
**Maintained by:** L V Gireesh  
**Last updated:** 26 December 2026

This log records what the client confirmed, working assumptions for team review and the questions still open. The dates below are the dates the entries were recorded.

## 1. Client approval

**DL-001 | Recorded 26 December 2026 | Approved (first slice only)**

Zeba Rizvi, General Manager, gave written approval in the Team Workspace after reviewing the revised summary:

> Thank you for the revised summary. I have read it and I approve the design for the first slice.

The client did not review the full proposal beyond the summary. The revised document must match that summary. This approval does not establish acceptance of the completed system, authorise every later technical detail or confirm that the acceptance tests have passed.

**Evidence:** Client's written reply in the Team Workspace. Save the original message under Documents and record the verified message timestamp there.

## 2. Confirmed business rules

All entries below were recorded on 26 December 2026. References are to the client's written clarifications and Dastarkhwan BRD v1.0.

| ID | Decision | Reason / implementation |
| --- | --- | --- |
| DL-002 | Every biryani batch records its company, outlet, dish, date, start time, total plate count and remaining plate count. | Orders link to the batch through their biryani items; later, handi reservations also link to a batch. The company field preserves the existing tenant design. |
| DL-003 | A handi must be reserved and collected at the booking outlet. | A batch at another outlet cannot fulfil the booking. Use the same outlet and company when allocating stock. |
| DL-004 | Silver contains 1 biryani, 2 curries, 1 kebab, 2 breads and 1 dessert. Gold adds 1 kebab and 1 dessert to Silver. | Use the agreed package when planning dishes and calculating a banquet booking. |
| DL-005 | Platinum is cumulative: Gold plus galouti and nihari. | The cumulative interpretation was initially an assumption. Zeba explicitly confirmed it; no Gold item is removed. |
| DL-006 | “half avl” means 60% of the full-plate price, rounded to Rs 10. | Use valid explicit numeric half-prices where provided. Apply this rule to the marker. Rounding direction is recorded separately in DL-009. |
| DL-007 | A full plate consumes 1 plate, a half plate 0.6, a 2 kg handi 6 and a 5 kg handi 15. The chef can close a batch early, leaving zero plates. | Never sell or reserve more than the available batch stock. Retain exact decimal counts and use a transaction so simultaneous sales cannot oversell. |
| DL-008 | Prices include GST. Minimum advances are 50% for handi and 25% for banquet bookings. | Apply the agreed BRD rules; keep historical business records rather than deleting them. |

## 3. Working assumptions and data loading

Recorded 26 December 2026. These are not additional client approvals. Confirm the remaining data-handling rules before the live import.

| ID | Working decision | Status / action |
| --- | --- | --- |
| DL-009 | Round the calculated “half avl” price to the nearest Rs 10; an exact midpoint rounds upward (e.g. Rs 135 becomes Rs 140). | Working assumption. Client confirmed the 60% rule and Rs 10 increment, not the midpoint direction explicitly. Confirm before loading. |
| DL-010 | A guest-count range such as 150–200 is not a confirmed count. | Flag `GUEST_RANGE` in the row report and hold the booking until the client supplies an exact count. Do not use the lower bound, upper bound or average by default. |
| DL-011 | “After Eid” does not identify a single event date. | Flag `DATE_UNCONFIRMED` in the row report and hold the booking until the exact date is confirmed. Do not infer an Eid date or year. Dates without a year and other ambiguous dates also require confirmation. |
| DL-012 | Normalise unambiguous values only: recognised price/advance formatting, exact data duplicates, known venue aliases and stated availability restrictions. | Proposed import policy. Flag conflicting duplicates, missing required values, ambiguous half prices, unknown venues, outdoor catering without an agreed mapping, or advances such as “paid” without an amount. Hold rows when a required value is unresolved. |
| DL-013 | Import in a background job with a row-by-row report. Repeating the same file must produce the same records, without duplicates. | BRD R19–R21. Proposed implementation: validate first, preserve source row numbers and account for all 67 menu rows and 35 banquet rows as loaded, corrected, duplicate or held. Team to agree stable record identifiers and retry behaviour before implementation. |

A held banquet row must not reserve a venue or be treated as a confirmed booking. Keep it visible in the import report until the missing detail is resolved.

## 4. First-slice technical decisions

Recorded 26 December 2026 from the existing design. These choices are retained in v1.1 and may be reviewed by the team. Approval of the client's summary does not separately approve each implementation choice.

| ID | Decision | Status |
| --- | --- | --- |
| DL-014 | Express and TypeScript API; React, PostgreSQL and Prisma as in the required stack. | Existing design. |
| DL-015 | JWT with current server-side account checks, bcrypt password hashes, fixed role enum, deny unspecified permissions. | Existing design. |
| DL-016 | Preconfigured company, outlet and staff for the first slice; active/inactive accounts; no hard deletion of business records. | Existing design; client clarification on onboarding remains open. |
| DL-017 | Company-scoped records with company/outlet assignment checks, UUID identifiers and unique email login. | Existing design; team review of constraints and login identifiers pending. |
| DL-018 | Proposed 15-minute access token in browser memory, no refresh-token workflow in the first slice, revoked token IDs retained until expiry. | Existing proposal; team to agree revocation storage and logout API. |
| DL-019 | One transaction saves order and stock deduction, with an atomic conditional update to avoid overselling. The server calculates prices using the outlet menu and checks the current batch. | Existing proposal; team to agree exact model, status transitions and API contracts. |
| DL-020 | Company-wide access is not granted until clarified. | Open; a user's normal scope remains their assigned outlet. |

## 5. Open points

- Confirm how guest-count changes after the 72-hour cutoff are handled, including whether any reduction is ever permitted with manager approval.
- Confirm the exact guest counts and dates for the held banquet rows, and other ambiguous import data.
- Confirm midpoint rounding direction before the menu import.
- Confirm preconfigured staff onboarding, fixed roles, unique email login (including kitchen screens) and any permitted company-wide access.
- Agree on batch/order models and tests, permissions, platform API contracts, deployment and the backup restoration procedure with the team.

## 6. Revision history

| Version | Date | Change |
| --- | --- | --- |
| v1.0 | 24 December 2026 | Initial design proposal submitted. |
| v1.1 | 26 December 2026 | Recorded first-slice approval and updated batch fields, handi outlet restriction, package contents, half-plate pricing, data-load flags, operating targets and risks. |
