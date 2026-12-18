---
name: wjexstudio
description: Plan, implement, verify, or resume a change in a repository. Use for feature work, bug investigations, and handoffs, or when asked to save an idea, record a lesson, or turn project results into a draft.
license: MIT
metadata:
  version: "0.1.0"
---

# WJEXSTUDIO

Start with the user's goal, the allowed actions and the local project rules. A plan describes work, never permission. Follow the user's language when reporting.

## Choose the next action

- For a question, review, or simulation, inspect existing evidence and reply in chat. For a read-only request, check for side effects such as caches or temporary files before running tools.
- For design alone, deliver the requested proposal and stop. A request to build includes planning and verification within scope.
- For engineering work, use the relevant [engineering playbook](references/engineering.md). For interrupted work, establish the resume point first. A status question after a stopped run only calls for a status report.
- For an explicit request to save an idea, or for reusable lessons, drafts, or measurement, use [knowledge and content](references/knowledge.md). Discussing an idea leaves it unsaved.

## Start or resume a change

1. Compare the requested outcome with the current behavior, prior decisions, and prerequisites. If an issue exists, read the relevant discussion through the latest decision. Check the working tree for changes to preserve.
2. For a multi-step change, turn the selected playbook into a short task list before editing. Include the expected user-visible outcome, a failure case, the verification method and any significant exclusion. Use the available plan tool or a short chat update. Keep a small fix in chat.
3. For work that spans sessions, keep one authoritative record in the project's approved location. Reuse the issue, plan or handoff. If none exists, create one only when authorized. Otherwise keep a resumable summary in chat. Reconstruct missing details from evidence and label any assumptions.
4. Proceed with reversible decisions in scope. Group material choices about behavior, cost, publishing, production or data risks with a recommendation. Continue independent work while waiting.

## Before handing off

Revisit each acceptance criterion. Fix failures within scope and rerun affected checks. If verification is blocked, name the missing evidence and what remains safe to do.

Report the result, the strongest evidence and remaining decisions. Distinguish local checks, live integration, user acceptance and release. Update the same work record when allowed. Capture a lesson only if it would change a future decision. Never copy private content into public issues or logs.
