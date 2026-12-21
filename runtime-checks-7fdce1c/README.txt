Runtime checks on NovaTask main 7fdce1c, run on 21 Dec 2026 (Sri Lanka time).
Method: a local copy of main with an in-memory MongoDB and test settings (NODE_ENV=test, one-off keys, no SMTP),
started from server.js. No application code was changed. The script is evidence_checks.mjs; the output is results.json.

1. ZAP rule 43 (Source Code Disclosure - File Inclusion, two instances in the final scan)
   PUT /api/tasks/:id with status "webapps/<id>" and with a random value, and PUT /api/users/settings with theme
   "settings" and with a random value. All four requests return HTTP 400 with a validation message that repeats the
   submitted value. No source code or file content is returned. The response lengths differ only because the
   submitted values differ, which explains ZAP's "differs sufficiently" heuristic. Decision: false positive.
   The settings theme is rejected by the UserSettings enum, so an invalid theme is not stored.

2. T15 array-valued filters
   GET /api/tasks?status=todo&status=done, ?status[]=todo and ?search[]=a&search[]=b all return HTTP 400.
   This covers the array part of the T15 procedure. It is a recorded check, not yet part of the automated suite.

3. T21 / threat T6-06 with email sending failing (no SMTP configured)
   POST /api/auth/login/send-otp for a registered, eligible account returns HTTP 503 "OTP sending is temporarily
   unavailable"; for an unknown address it returns HTTP 200 with the generic message. POST /api/auth/register for an
   existing unverified account also returns 503. The replies differ when delivery fails, which reveals that an
   account exists. When delivery succeeds the code returns the generic 200 message for both (code path in
   authController.js issueOtpForUser and respondToOtpSendResult). Follow-up: R6.

4. T02 (results-2), with the API in production mode (NODE_ENV=production, one-off keys, placeholder SMTP settings).
   A token signed with the old default access key that PR #8 removed, with or without the purpose claim, returns
   HTTP 401. A token signed with another random key returns 401, and an unsigned token (alg "none") returns 401.
   A valid current token returns 200. The script for this check and the T04 check is not published.

5. T04 (same run). POST /api/auth/oauth-mock returns HTTP 401 without a token, because every route outside the
   public list requires sign-in, and HTTP 404 with a valid token. No Set-Cookie header and no token in the body in
   either case. Table 15 expects 404; the anonymous 401 comes from the default-deny guard that runs first.

6. T19 (evidence_checks_3.mjs, results-3). A code issued by the real login/send-otp handler is stored with an expiry
   600 seconds after the request (10 minutes). Together with the automated tests for expired, reused and simultaneous
   codes, this covers the T19 procedure. The code value is never printed.
