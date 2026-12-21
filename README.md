# NovaTask · Phase 3 evidence

**IS 4660 · Group 4 · Defense Matrix**  
Secure coding and action plan · 21 December 2026

The application under review is [NovaTask at `1863cc2`](https://github.com/DefenseMatrix-IS4660/NovaTask/commit/1863cc2c2be4b536b5790000b1d00f36f6b4e3b8). This collection preserves selected evidence for that revision. The report and action plan register are submitted separately.

## Verification at a glance

| Area | Result | Evidence |
|---|---|---|
| Static analysis | Main quality gate passed | [Workflow screenshot](screenshots/05-sonarqube-main-1863cc2.png) · [Gate export](sonarqube/1863cc2/quality-gate.json) · [Run 50766696963](https://github.com/DefenseMatrix-IS4660/NovaTask/actions/runs/50766696963) |
| Automated tests | 94 backend and 24 frontend tests passed | [Numbered CI excerpt](ci/test-results.txt) · [Test job](https://github.com/DefenseMatrix-IS4660/NovaTask/actions/runs/50766696963/job/156659076401) |
| Peer review | 13 approved and merged PRs, 6 written reviews | [Review record and PR links](reviews.md) · [Merged list](screenshots/10a-merged-prs.png) |
| Dynamic analysis | 24 distinct alert names in the final report | [ZAP workflow](screenshots/08-zap-workflow-1863cc2.png) · [Final alerts](screenshots/07a-zap-full-1863cc2.png) · [Run 50766802507](https://github.com/DefenseMatrix-IS4660/NovaTask/actions/runs/50766802507) |

The runner excluded the legacy `auth.test.js` script before counting tests. Follow-up O-08 remains open. GitHub may require sign-in to view logs.

## SonarQube Cloud

| Analysis | Open issues | Vulnerabilities | Bugs | Code smells | Overall coverage |
|---|---:|---:|---:|---:|---:|
| [17 Dec · fb3b71f](sonarqube/fb3b71f/analysis.json) · [Measures](sonarqube/fb3b71f/measures.json) · [Issues](sonarqube/fb3b71f/issues.csv) · [Dashboard](screenshots/01-sonarqube-initial-fb3b71f.png) | 74 | 16 | 19 | 39 | Unmeasured |
| [21 Dec · 1863cc2](sonarqube/1863cc2/analysis.json) · [Measures](sonarqube/1863cc2/measures.json) · [Open issues](sonarqube/1863cc2/issues-open.csv) · [All 74 first-scan issues](sonarqube/1863cc2/first-scan-vs-final-74-issues.csv) | 58 | 3 | 18 | 37 | 64.7% |

The [main quality gate](sonarqube/1863cc2/quality-gate.json) recorded 93.1% coverage and 0.4% duplication on new code. The checks below concern individual pull requests.

## OWASP ZAP

| Screenshot | Revision | High | Medium | Low | Info | Distinct names | Site records | Run |
|---|---|---:|---:|---:|---:|---:|---:|---|
| [17 Dec trial](screenshots/06b-zap-trial-7e76f05.png) | `7e76f05` | 0 | 2 | 5 | 7 | 14 | 14 | [50107324289](https://github.com/DefenseMatrix-IS4660/NovaTask/actions/runs/50107324289) |
| [20 Dec baseline](screenshots/06a-zap-baseline-e3bfbf2.png) | `e3bfbf2` | 0 | 3 | 8 | 9 | 20 | 21 | [50634906675](https://github.com/DefenseMatrix-IS4660/NovaTask/actions/runs/50634906675) |
| [21 Dec full](screenshots/07b-zap-full-7fdce1c.png) | `7fdce1c` | 1 | 4 | 8 | 11 | 24 | 25 | [50718263942](https://github.com/DefenseMatrix-IS4660/NovaTask/actions/runs/50718263942) |
| [21 Dec final](screenshots/07a-zap-full-1863cc2.png) | `1863cc2` | 1 | 4 | 8 | 11 | 24 | 25 | [50766802507](https://github.com/DefenseMatrix-IS4660/NovaTask/actions/runs/50766802507) |

Full reports: [1863cc2](zap/1863cc2-full-scan/report.md) · [7fdce1c](zap/7fdce1c-full-scan/report.md) · [PR #9 baseline](zap/e3bfbf2-baseline-pr9/report.md) · [17 Dec trial](zap/7e76f05-trial-baseline/report.md) (Markdown; each folder also holds the HTML and JSON reports).

The final full scan ran on a disposable build in GitHub Actions. The seed step covered 20 of 26 API routes. The workflow recorded 141 passed rules, nine warnings and zero failed rules. The High alert remains visible in the scanner output. The report explains the team's subsequent assessment of rule 43.

## Reviews and branch rules

| Pull request | Written review and merge | SonarCloud | Gitleaks |
|---|---|---|---|
| [#12 · OTP replies](https://github.com/DefenseMatrix-IS4660/NovaTask/pull/12) | [Review 12](screenshots/10b-pr12-review.png) | [PR 12 gate](screenshots/10c-pr12-gate.png) | [PR 12 scan](screenshots/09a-gitleaks-pr12.png) |
| [#13 · Shared login limiter](https://github.com/DefenseMatrix-IS4660/NovaTask/pull/13) | [Review 13](screenshots/10d-pr13-review.png) | [PR 13 gate](screenshots/10e-pr13-gate.png) | [PR 13 scan](screenshots/09b-gitleaks-pr13.png) |

Both Sonar checks passed for all 13 PRs. The available records show Gitleaks checks for PRs #7–#13.

[Rulesets](screenshots/12-rulesets.png) · [Main branch protection](screenshots/12a-protect-main.png) · [Required checks](screenshots/12b-required-checks.png) · [Repository rules](https://github.com/DefenseMatrix-IS4660/NovaTask/rules)

## Exported files

| Folder | Contents |
|---|---|
| [sonarqube](sonarqube) | SonarQube Cloud API exports for fb3b71f (first scan), 7fdce1c and 1863cc2: analyses, measures, quality gates and issues. `first-scan-vs-final-74-issues.csv` gives the final status of every first-scan issue. |
| [zap](zap) | ZAP reports (HTML, JSON, Markdown) for the four scans, with the scan details and seeded routes. |
| [github](github) | Approvals and written reviews for PRs #1 to #13, every check run on each approved commit, and the two rulesets, exported on 21 December 2026. |
| [ci](ci) | The full log of [run 50766696963](https://github.com/DefenseMatrix-IS4660/NovaTask/actions/runs/50766696963) on 1863cc2 and the numbered excerpt. |
| [follow-up-prs](follow-up-prs) | Records of PRs #12 and #13 and the local test run of both changes on 7fdce1c. |
| [runtime-checks-7fdce1c](runtime-checks-7fdce1c) | Local runtime checks on 7fdce1c: rule 43, T15 array filters, T21 replies when email sending failed (before PR #12), T02 old-key tokens, T04 mock route and T19 code lifetime. The script for the T02 and T04 checks is not published; its results are. |
| [npm-audit](npm-audit) | Production dependency audit of the 7fdce1c lockfiles, which are unchanged in 1863cc2. |
| [screenshots](screenshots) | 17 screenshots of SonarQube Cloud, GitHub Actions runs, pull requests, checks, rulesets and ZAP reports. |

The screenshots and exports are unchanged copies with shorter filenames, except for these changes made for publication:

- `screenshots/01-sonarqube-initial-fb3b71f.png`: the browser's bookmarks bar and profile icons are blurred.
- `follow-up-prs/local-test-run-p4-p5.txt`: local folder paths are replaced with `<repo>`.
- `follow-up-prs/local-test-run-p4-p5.txt` and `ci/sonarqube-workflow-1863cc2.log`: OAuth state and code values from the test runs are replaced with `<redacted>`.
- `runtime-checks-7fdce1c`: the script for the T02 and T04 checks is withheld because it handles historical key material; its results file is included.

Test counts and results are unchanged. The tables summarise these records. The CI excerpt keeps the line numbers of the full log.
