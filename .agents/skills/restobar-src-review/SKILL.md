---
name: restobar-src-review
description: Review RESTOBAR source code or a specified diff with reproducible findings and real quality-check evidence. Use for requests to review src, audit a frontend flow, or assess a change; preserve review-only scope unless fixes are requested.
---

# RESTOBAR source review

Project-local skill. Keep it inside this repository; do not install globally.

## Inputs from the user

Need a repository and a target: a directory, file, flow, or diff/base. Default to `src` when the request says “review the code”; if no base is supplied, review the current files, not an invented PR diff. Ask only if the repository or target is genuinely ambiguous.

A request to review means inspect and report. Change source only when the user requests fixes; approval to inspect is not approval to refactor, install tools, commit, push, or publish. Report in the user's language. No real credentials or production data are needed for mock review.

Read repository instructions and the [quality policy](../../../docs/SKILL_CODE_QUALITY_RESTOBAR.md). Its gates and report format apply. If instructions call for corrections but the user requested review only, report the blockers and proposed fixes without editing source. In an extracted example without that policy, explicitly report that project thresholds cannot be certified; still complete the code review.

## Steps

### 1. Establish the baseline

Inspect `git status --short`, `git diff --stat`, unstaged/staged diffs, and the target's file list. Include untracked target files by reading them directly. Record HEAD/base when available. No Git metadata or an unborn branch without HEAD is not a blocker: review the supplied files and state that attribution to a commit is unavailable. Empty diffs do not exclude untracked files from a directory review.

Separate existing findings from regressions; unchanged code is still in scope for a whole-directory review. Preserve unrelated working-tree changes. If resuming an interrupted review, recover outputs/exit codes from existing processes before rerunning commands. Label prior-session results historical until verified against current code.

### 2. Read in bounded groups

Use `rg --files` and focused searches, then read numbered sections by responsibility: contracts and state, mutations, page coordination/templates, components/styles, and tests. Follow callers and data flow. Avoid concatenating the entire tree or producing a single enormous parallel output; truncated output is not reviewed evidence. Re-read any truncated relevant section.

For RESTOBAR, check these interactions when present:

- Integer-cent arithmetic, historical line prices and quantities.
- Draft versus sent rounds; new rounds send only pending lines.
- Double confirmation and interleaving of asynchronous actions.
- Print errors retain orders; retries/copies communicate simulated versus physical results accurately.
- Transfer/merge conserves consumption, guests, ownership, history and coherent table/account states. Test both source and destination outcomes.
- Prebill blocks pending drafts; reopening enables new attention consistently.
- Local component inputs/outputs, typed error handling, mock isolation and semantic theme tokens.
- Form validation, accessible names, keyboard/focus, responsive controls, loading/error/empty/disabled states.

Do not report documented demo credentials as leaked production secrets, or absence of backend/offline persistence as a regression in this UI-first project. Do not infer numeric cognitive complexity, coverage or duplication from manual reading.

### 3. Gather verification evidence

Read `package.json`, tsconfigs and test/build configs before selecting checks. Run existing applicable scripts with the correct runner. Discover tools locally; do not install missing infrastructure or use commands that fetch packages merely to complete a review.

Common checks in this repository (only if present):

- `npx --no-install tsc --noEmit -p tsconfig.app.json`: application TypeScript, not all templates/stories/tests.
- `npm run build`: Angular compilation/templates.
- `npm run check:architecture`: basic import boundaries, not comprehensive architecture analysis.
- `npm run format:check`: formatting, not lint.
- `npm test`: Node/tsx mock tests; do not append Jest/Angular flags such as `--watch=false`.
- `npm run e2e`: affected user flows with the installed browser and configured server.
- `npm run build-storybook`: component/story integration when relevant.

Parallelize independent checks only when they do not share mutable build artifacts or conflict on servers. Keep each result identifiable. A shell chain's final exit code does not prove earlier commands passed; capture per-command results. Read full failures, bounded successful summaries and explicit exit codes. Never infer a pass from a command merely starting.

Assess each control separately against the supplied artifact, including extracted examples: Angular template checks are `NO APLICA` for a JavaScript-only module without templates; an applicable coverage or lint check lacking tooling is `NO EJECUTADO`. Do not require Angular tooling merely because the policy comes from RESTOBAR, and do not mark an applicable check `NO APLICA` just because its tool is missing.

Reproduce material defects with minimal inputs or an isolated temporary fixture. Do not alter reviewed source or its tests in review-only mode. Prefer observable behavior over speculative style complaints. Existing happy-path tests passing does not invalidate a demonstrated edge-case defect.

### 4. Report and finish

Lead with prioritized findings: severity, file/line, concrete trigger, observed versus expected behavior, impact, and proposed correction. Group related symptoms of one defect. Distinguish confirmed repros, static findings and unverified suspicions; omit weak claims that cannot be grounded.

Then use the quality policy's report: scope/base, control/evidence table, findings, changes performed (none for review-only), commands/results, risks, and decision. Keep the chat concise by saving a substantial report to a user-visible Markdown file if useful; do not overwrite an unrelated report.

Use `APROBADO`, `FALLIDO`, `NO EJECUTADO`, and `NO APLICA` for controls. Known blocking defects take precedence: global `FALLIDO` / `BLOQUEAR`. Otherwise missing mandatory evidence means `NO VERIFICADO` / `PENDIENTE DE VERIFICACIÓN`. No overall approval without measured mandatory gates; unavailable tools do not prevent delivering the review.

## Session pitfalls to avoid

- The previous review was interrupted after commands launched: starting checks is not finishing a review. Collect outstanding results or mark them unavailable.
- Oversized batched reads truncated source: inspect in bounded groups and track unread files.
- The existing generic quality workflow includes fixing findings: a review-only request must not silently become implementation.
- There is no guarantee of lint, Sonar, coverage or browser availability. Record missing evidence rather than inventing scripts, percentages or scores.
- Do not call the whole project reviewed after only checking a diff, or declare a passed happy-path flow exhaustive.

## Done

- Every requested source area is inspected, or exclusions are explicit.
- Material findings have precise locations and a reproducible trigger or clear static proof.
- Applicable checks have observed outputs and per-command status; missing measurements are named.
- The report distinguishes existing defects, new regressions and review limitations.
- Review-only source remains unchanged; unrelated work is preserved.
- The user receives the report and quality decision, without an unsolicited commit, push or infrastructure change.

## Trigger examples

- `/restobar-src-review Revisa src; solo informe, sin modificar código.`
- `/restobar-src-review Revisa el flujo de traslado y unión de mesas y sus pruebas.`
- `/restobar-src-review Revisa los cambios contra main y corrige únicamente los bloqueantes de ese diff.`
