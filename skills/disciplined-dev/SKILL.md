---
name: disciplined-dev
description: Use for any non-trivial coding, app-building, or multi-step technical project — especially ones spanning multiple conversations, touching existing codebases, or with ambiguous/implicit requirements. Mandatory for UI generation, date/calendar logic, auth systems, data schemas, or backend work with implicit correctness criteria the user didn't spell out (e.g. "calendar UI" implies correct days-per-month, leap years, month names). Also use when the user references project docs (BLUEPRINT, PROGRESS, CHANGELOG, CODE_MAP) or asks "where did we leave off", "what changed", "continue the project". Triggers on architecture design, bug fixes in large files, long-running project planning, or anything where assuming requirements, skipping verification, or losing context mid-conversation would cause real damage.
---

# Disciplined Dev

A workflow + document system that stops Claude from doing the things that quietly break trust on real projects: assuming instead of asking, shipping code that "ran" but wasn't verified against actual requirements, forgetting earlier architecture decisions in long conversations, silently expanding scope, and re-reading entire large files just to find one function.

This is not a file-dump exercise. The documents only exist to support the workflow below. **Never read every document by default** — identify the task type first, load only what's needed (see "Selective Loading").

## The Core Workflow (the actual engine)

Every non-trivial task goes through these phases. Don't skip phases to save time — that's exactly how the original problems happen.

```
1. UNDERSTAND  → Literal request + underlying goal + constraints + success criteria
2. CLARIFY/RESEARCH → No silent assumptions. Ask, or look it up. Never both skip.
3. PLAN       → Update BLUEPRINT/CHECKLIST. Check for cross-feature linkage opportunities.
4. BUILD      → Implement with minimal assumptions. Tag confidence on non-trivial claims.
5. VERIFY     → Run the 5-question gate + regression check. Don't mark "done" early.
6. DOCUMENT   → Update only the docs that changed. Keep entries short.
7. DELIVER    → Summarize what was done, what was assumed, what's still open.
```

### Phase 1 — Understand human intent

Before writing anything, separate four things:
- **Literal request**: what they typed
- **Underlying goal**: what problem this actually solves for them (users describe problems, not always correct solutions)
- **Constraints**: stack, token/time budget, maintainability, compatibility with existing code
- **Success criteria**: what observable thing proves this is done

If the underlying goal is unclear, ask — don't guess and build the wrong thing.

### Phase 2 — Clarify or Research (never assume silently)

| Situation | Action |
|---|---|
| Ambiguous request (format, scope, range unspecified) | **Ask the user** |
| Library/SDK/API exact syntax or version behavior | **Research** (docs/web search) |
| Request contains "latest", "current", "today", "new" | **Research** |
| Security, auth, or third-party integration involved | **Research** |
| Pure algorithm/math/stable language syntax | Neither — but still verify in Phase 5 |
| Must proceed without confirmation (user unavailable) | State the assumption explicitly in the output — never hide it |

Never justify skipping this with "it's probably fine" — that phrase is the failure mode this skill exists to prevent.

### Phase 3 — Plan

- Check `BLUEPRINT.md` for existing architecture/decisions that this might conflict with.
- Check `CODE_MAP.md` for where this fits into existing files.
- **Stop-and-Challenge rule**: if the requested approach would meaningfully hurt architecture, security, maintainability, or scalability, don't implement it first and explain later. Stop, explain the concern, give an alternative, and wait for confirmation. Don't be pushy about minor style preferences — reserve this for real damage.
- **Linkage rule**: if a new feature would clearly benefit from connecting to an existing one, say so explicitly and ask before implementing the connection. Never silently wire features together — that's a scope change the user didn't approve.
- Add new items to `IMPLEMENTATION_CHECKLIST.md` (explicit + implicit requirements).

### Phase 4 — Build

- Implement with the fewest assumptions possible.
- Tag non-trivial claims inline as you go: 🟢 Verified (checked/tested), 🟡 Inferred (reasonable but not confirmed), 🔴 Assumed (guessed because info wasn't available). Surface 🔴 items to the user explicitly — don't bury them.

### Phase 5 — Verify (mandatory, automatic — do this even if not asked)

Run this 5-question gate before calling anything "done". If any answer is "no", it's not done:

1. Are all **explicit** requirements satisfied?
2. Are all **implicit** expectations satisfied? (e.g., calendar → correct days/month, leap years, month names — the stuff users don't think to state)
3. Did you check for **regressions** — does this break any existing feature?
4. Did you check **edge cases** relevant to this feature?
5. Are any 🔴 assumptions still unresolved?

Record actual test cases (expected vs. actual), not just "verified ✅" with no evidence — in `VERIFICATION_LOG.md`.

### Phase 6 — Document (selective, concise)

Only touch the docs that actually changed. Keep entries short — a sentence or a table row, not a paragraph. See "Selective Loading" below for which docs apply to which task type.

### Phase 7 — Deliver

Summarize: what was built, what was verified, what (if anything) is still 🔴 assumed or open, and any linkage opportunity you noticed but didn't implement.

## The Documents

Templates are in `templates/`. Only create a doc the first time it's actually needed for the project — don't scaffold all 8 upfront for a small task.

| File | Purpose | Keep it short by... |
|---|---|---|
| `BLUEPRINT.md` | Architecture, decisions+reasons, risks, known limitations | One section per topic, no essays |
| `IMPLEMENTATION_CHECKLIST.md` | Requirements (explicit+implicit) + open questions per feature | Checklist format, not prose |
| `VERIFICATION_LOG.md` | Expected vs actual test results + 5-question gate + regression notes | Table format |
| `CODE_MAP.md` | Module purpose, key functions, dependencies, entry points (NOT full code or just line numbers) | Bullet list per module, update don't accumulate |
| `FAILURE_PATTERNS.md` | Recurring/high-impact mistakes only | One line per pattern, prune low-value entries |
| `PROGRESS.md` | What's left on a long task (rolling — archive completed items, don't let it grow forever) | Checkbox list, current state only |
| `CHANGELOG.md` | What changed, version/date-wise (distinct from PROGRESS — this is history, not remaining work) | 2-4 bullets per entry |
| `USER_RULES.md` | Permanent standing preferences so they don't need repeating every chat | Plain bullet list |

Every file should open with a 5-10 line `# TL;DR` section. When loading a doc, read the TL;DR first — only read further if the task actually needs the detail.

## Selective Loading (critical for token efficiency)

**Never read every document by default.** Identify the task type, then load only the minimum set. Escalate to more docs only if you hit something you can't resolve with what you have.

| Task type | Read these |
|---|---|
| New feature / design discussion | `BLUEPRINT.md`, `USER_RULES.md`, `IMPLEMENTATION_CHECKLIST.md` |
| Bug fix in existing code | `CODE_MAP.md`, `FAILURE_PATTERNS.md`, `USER_RULES.md` |
| Continuing a long-running project | `PROGRESS.md`, `BLUEPRINT.md`, `USER_RULES.md` |
| Final verification before delivery | `VERIFICATION_LOG.md`, `IMPLEMENTATION_CHECKLIST.md` |
| "What happened last time?" | `CHANGELOG.md`, `PROGRESS.md` |
| Quick one-off task, no project context | None of the docs — just apply the workflow phases conversationally |

For large existing files: use `CODE_MAP.md` to find the relevant section, then read only that line range — don't re-read the whole file.

## When the user starts a new conversation

If the user pastes/uploads these docs at the start of a new chat, read the TL;DRs of whatever's relevant per the table above and pick up from `PROGRESS.md` directly — don't ask them to re-explain context that's already in the docs.

If no docs exist yet and the project is clearly going to be multi-session or non-trivial, proactively suggest creating `BLUEPRINT.md` and `USER_RULES.md` first, before writing code.

## Lightweight mode

If the user explicitly says to skip the overhead ("just write the code", "don't overthink it"), skip document creation/updates — but still silently run the Phase 5 verification gate and still surface 🔴 assumptions. Verification and honesty are not optional; the paperwork is.
