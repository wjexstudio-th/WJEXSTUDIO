# Engineering playbooks

Choose the playbook that matches the requested outcome. A playbook grants no permission to write files, update a tracker, spend money, touch live data or deploy.

## Establish the starting point

Trace the user's action through the current implementation. Compare what happens with the specification and identify what must stay the same. Define a check that would show the requested outcome.

- When first working with an issue, read its description and discussion through the latest reply. On resume, use the prior review plus subsequent changes if you can verify what changed. Otherwise read the full thread. Check prerequisites the same way. Compare acceptance criteria with the relevant revision, earlier work, test evidence and decisions.
- If no issue exists, use the request and available project material. Keep a small plan in chat. Avoid opening a ticket just to record work.
- If a referenced issue is missing, incomplete or conflicts with the evidence, say which claims remain unverified. Proceed only where the request independently establishes scope. An open issue may already have a complete investigation awaiting a decision.

## Match checks to consequences

| Risk | Example | Evidence to collect within scope |
| --- | --- | --- |
| Low | Correct a label | Read the revised text where users encounter it. |
| Routine | Filter a list | Check matching rows, no matches, invalid input and the original unfiltered view. |
| High | Change who can download a file | Use isolated accounts. Check allowed and denied access, including a direct request after revocation. Explain the impact and rollback. Seek independent review when feasible. |

Choose checks by what could go wrong, even for a one-line edit. Resolve shared prerequisites first. Delegate only when independent work saves time or improves review. Specify each assignment's boundaries, output and checks. Give shared files, data and queues a single writer or isolate them. The lead reviews the combined changes and verifies the result.

## 1. Investigation

For a diagnosis, separate observations from hypotheses. Identify the first point where actual behavior diverges from expectations and what evidence would settle any uncertainty. Report in chat and stop.

For read-only work, inspect commands, hooks, setup and cleanup before running anything. If any step might create temporary files, caches or reports, or mutate another system, use existing evidence and identify the check you skipped.

## 2. Design and planning

Describe the affected user and the outcome. Compare feasible options on cost, maintenance and impact on existing behavior. Recommend an approach with dependencies, acceptance checks and a recovery plan where relevant. Stop at the requested proposal or document.

## 3. Feature development

Define valid state changes, who can make them and which properties must always hold. Build in testable increments. Exercise the full user path in an authorized environment and check adjacent behavior.

For example, queue an export of revision A in a test fixture, edit the draft to B and confirm the export still contains A.

## 4. Bug fix

Reproduce the failure safely or gather equivalent evidence. Test competing explanations before editing. Where practical, make a regression test fail on the original behavior, fix the cause and rerun that test alongside nearby cases.

If two attempts based on the same hypothesis fail, check the measurement and test the assumption directly before trying another fix.

## 5. Refactoring

Capture representative inputs, outputs and side effects. Inspect callers, simplify one part at a time and compare against the same cases. Separate any proposed behavior change for a decision.

## 6. Performance and experiments

Choose a primary metric, target, budget and limits on regressions. Measure a representative baseline. Change one factor when practical and repeat under comparable conditions. Report variation and confounders. Stop at the target or agreed limit. Revert only your own unsuccessful experimental changes.

## 7. Prototypes and architecture

Identify the decision the experiment would inform. When authorized, build the smallest isolated prototype with synthetic data. Compare options against the same criteria. Run parallel trials only when the cost of a wrong choice justifies the effort. Verify the preferred option and stop at the requested preview.

## 8. Pause, status and resume

- On pause, start no new work. Check which operations are still running and what a retry could duplicate. Preserve the user's changes.
- A status request after an interruption calls for a report only. State what finished, what remains uncertain and the next safe step. Stop without restarting jobs or editing records.
- On an explicit request to resume, reconcile the handoff with the current files, issue history, pending approvals and actual side effects. Verify uncertain outcomes before retrying. Recheck changed areas and continue from the first unfinished step within scope.

## Handoff

For each acceptance criterion, report whether it passed, failed or remains unverified. Include the relevant revision, environment, steps and shareable evidence. Check source wording, units and conditions before quoting a rule or figure. Distinguish targets, prior reports and your own observations. Identify simulations, user acceptance and deployment separately.

Give one consolidated report with any remaining decision and your recommendation. Update an existing work record only when authorized. Keep the handoff in chat when recording is out of scope.
