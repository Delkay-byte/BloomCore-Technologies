# Form and backend integration audit

**Date:** 2026-12-05
**Build:** production (`next start`, http://localhost:3100) with the local Miniflare D1 database
**Endpoint under test:** `POST /api/enquiries`
**Harnesses:** `scripts/qa/interaction-qa.mjs`, plus direct `curl` calls recorded below

## Forms discovered

| Form | Route | Fields | Submit |
| --- | --- | --- | --- |
| Quick enquiry | `/` | name, email, problem, privacy ack | "Send enquiry" |
| Contact form | `/contact` | full name, email, enquiry type, message, privacy ack | "Send enquiry" (+ "Try again" on error) |
| Help chat composer | all routes | message input | "Send" |
| Analytics consent | all routes | Allow / Decline | consent buttons |

The two enquiry forms share the `/api/enquiries` endpoint. Neither is frontend-only: both POST JSON and read the
real response.

## Endpoint results — direct verification

These are actual server responses, not frontend notifications.

| # | Test | Request | Status | Response | Verdict |
| --- | --- | --- | --- | --- | --- |
| 1 | Empty body | `{}` | **422** | per-field errors for fullName, email, enquiryType, message, privacyAck | PASS |
| 2 | Invalid email | `email: "not-an-email"` | **422** | `"Enter a valid email address, for example name@example.com."` | PASS |
| 3 | Valid submission | complete, safe test data | **200** | `{"ok":true,"duplicate":false,"leadNumber":"BC-2026-000001","messageLength":119}` | PASS |
| 4 | Duplicate resubmission | identical payload | **200** | `{"ok":true,"duplicate":true,"leadNumber":"BC-2026-000001"}` — same lead, not a second record | PASS |
| 5 | Malformed JSON | `not json` | **400** | `"The request could not be read."` | PASS |
| 6 | Markup in fields | `<script>` / `onerror` payload | **200** | stored as text; React escapes on render | PASS |
| 7 | Unauthenticated internal read | `GET /api/internal/leads` | **401** | `"Sign in with the authorised BloomCore account."` | PASS |

### Validation is server-side, not just client-side

Test 1 and 2 were sent directly to the endpoint, bypassing the browser entirely. The server still rejected them
with the same field-level messages the UI shows. Client validation is a convenience; the server is authoritative.

### Duplicate handling

Test 4 proves idempotency at the data layer: the same enquiry does not create a second lead. The client also sends
an idempotency key and disables the submit button while a request is in flight, so accidental double-clicks cannot
produce duplicates.

### Success is genuine

`leadNumber` is issued by the database sequence, and the record was confirmed present with:

```sql
SELECT lead_number, email, full_name FROM leads WHERE email LIKE '%example.com';
-- BC-2026-000001  qa-release-verification@example.com  QA Release Verification
-- BC-2026-000002  x@example.com                        <script>alert(1)</script>
```

The UI does not report success unless the API returns `ok: true`.

## Frontend state coverage — `interaction-qa.mjs`

| State | Quick enquiry | Contact form |
| --- | --- | --- |
| Empty submit blocked | PASS — "Enter your name." | PASS — 5 invalid fields |
| Focus moves to first invalid field | PASS | PASS — `fullName` |
| Valid submission confirms | PASS | PASS |
| Request carries no secrets | PASS — 1 request, no credentials | PASS |
| Retry after error | PASS — "Try again" resets the idempotency key | PASS |

## Test-environment safety

The brief forbids fabricated enquiries in a live business workflow. Handling:

- Submissions went to **`localhost`**, which uses the **local Miniflare D1** at
  `.wrangler/state/v3/d1/`. No production database was involved — `wrangler` reported
  "Executing on **local** database LEADS_DB" and requires an explicit `--remote` flag otherwise, which was never passed.
- Only two records were ever created, both with `@example.com` addresses and explicit QA names.
- Both were deleted afterwards, scoped by lead number **and** email so a mismatched id alone could not remove
  anything else. Post-deletion state:

  | Table | Before | After |
  | --- | --- | --- |
  | leads | 2 | **0** |
  | lead_activity | 2 | **0** |
  | notifications | 2 | **0** |

- The `sequences` row now reads `2`, because lead numbers are never reused by design. This is a local-only
  artefact of the test; production numbering is untouched.

- No email or SMS was sent to a real person: the enquiry notification path writes to the local database's
  `notifications` table, and both addresses were `@example.com`.

## Limitations

1. **Cloudflare Access is absent locally.** In production the internal Lead Desk is protected by Cloudflare
   Access; locally `/api/internal/*` returns 401 instead. Both outcomes deny unauthenticated access, which is the
   property that matters, but the production Access policy itself can only be confirmed against the live host.
2. **Notification delivery is not observable locally.** The endpoint records a notification row; actual outbound
   email dispatch happens in the deployed Worker with its configured mail credentials. The post-deployment smoke
   test covers the live behaviour with a controlled submission.

## Verdict

**PASS.** Both forms validate, submit, handle duplicates, recover from errors, and report success only when the
backend confirms it. No record from this exercise remains in any database.
