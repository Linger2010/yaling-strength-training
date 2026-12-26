# Mandatory programming quality-control checklist

Applies to every workout creation, revision, substitution, reschedule, readiness adaptation and post-workout reassessment, including decisions to retain existing plans. Record actual results immediately even if programming review is blocked. Honor requests to hold programming.

## Audit protocol
Create a dated audit in progress/programming-audits/ for each programming interaction (unique filename, never overwrite prior audit). Record target session dates, location, trigger, source commit or blob SHAs, counts, reviewed ranges, decisions and verification evidence. Use PASS, BLOCKED, PARTIAL or N/A (with reason). Never mark PASS for merely fetching, truncated output, or relying on memory. Read in batches or compact lossless structured representations until all required material has been reviewed. No silent omissions. If blocked, record the limitation and clearly label any necessary provisional decision; do not represent the plan as fully validated. Do not delay recording confirmed results. Keep audit private in training repo; no app publication.

## Gate A: Sources and readiness
- [ ] A1 Freshly retrieve and review COACHING_RULES.md, this checklist, EXERCISE_SELECTION.md, EXERCISE_MENU.md, TRAINING_STATUS.md, CURRENT_WORKOUT.md, SCHEDULE.md, EQUIPMENT.md.
- [ ] A2 Review complete data/sessions.json and data/exercise_records.json across all dates; record counts and blob SHAs. Distinguish actual, prescribed, skipped and unknown.
- [ ] A3 Enumerate history/ from main; review every original note and complete archive/Yaling_Training_Handoff.md, including Shelby feedback and equipment inventories. Record filenames/count and reviewed ranges; disclose missing/truncated material.
- [ ] A4 Verify progression index source SHA, record count and one-to-one source indices; regenerate if stale. Index supplements original history, never replaces it.
- [ ] A5 Confirm actual location inventory, increments, machine starting weights, resistance differences, occupancy alternatives and constraints; distinguish home/hotel.
- [ ] A6 Assess current and expected session-date readiness, elapsed recovery, intervening activity, sleep, energy, soreness, joint symptoms and performance. Unknowns remain unknown.

## Gate B: Programming
- [ ] B1 Define long-term, phase, weekly and session goals; justify phase transitions and split changes.
- [ ] B2 Calculate muscle-specific weekly direct and indirect working volume, frequency and fatigue from actual completed plus planned sessions, clearly separated. Explain counting assumptions; do not count power or core as equivalent hypertrophy sets indiscriminately.
- [ ] B3 For every proposed exercise review all comparable records and related variants; document latest exact match, longitudinal trend, RIR, technique, limiting factor, symptoms and progression opportunity. Shelby sessions count as performed as planned (user, Dec 26, 2026); keep load ranges as ranges; no false equivalence.
- [ ] B4 For every exercise document why selected, why load/reps/sets/rest are appropriate, whether progress/maintain/reduce/substitute, and a concrete next progression trigger. Apply EXERCISE_SELECTION.md: compare feasible alternatives for primary slots and new/changed/problematic accessories, document selection, rejection, overlap, progression and fallback; justify retained accessories. Do not force increases or indefinite maintenance.
- [ ] B5 Check movement/muscle coverage, complementary supersets, unilateral stability, core, power, bone health and cardiovascular goals across week. Preserve Shelby-style continuity; justify changes and avoid redundant fatigue.
- [ ] B6 Check shoulder/wrist/ankle and other symptoms, pain-free alternatives, stop conditions and assessment advice when warranted. Normal default if expected recovered; conditional reduced dose if needed.
- [ ] B7 Budget realistic warm-up, reps, rest, setup and transitions for approximately 60 minutes; respect short easy warm-up, no dedicated cardio finisher or timed cooldown unless agreed. No filler or rushed technique.
- [ ] B8 Check guide format: dated session, location, objective, RIR, numbered blocks, sets/reps/loads, cues, alternatives, rest once at block bottom, unequal superset rounds explicit, latest exact matching completed record only (or no match).

## Gate C: Adaptation and synchronization
- [ ] C1 Reassess every future planned session after new feedback; record each date and change/retain rationale. Respect hold requests.
- [ ] C2 Record confirmed actuals, corrections and unknowns separately from original prescriptions; preserve history and check duplicates/counts.
- [ ] C3 Update applicable history, structured records, progression index, dashboard, timeline, status, current plan, schedule, equipment and rules. If not applicable state why.
- [ ] C4 Verify writes by readback and semantic checks (not just matching text or generic substring); check exact dates, loads, sets, conditions and preservation. Record commit SHAs. Distinguish repository verification from deployment/live app verification.
- [ ] C5 Complete audit with gate statuses, blockers, provisional decisions and user-facing summary. Commit audit and verify readback. Never claim audit complete if any required gate is partial/blocked.

## Minimum audit format
- Date/trigger/target sessions/location:
- Source snapshot and coverage: file paths, SHAs, counts, reviewed ranges:
- Gate A statuses and evidence:
- Gate B statuses and evidence:
- Per-exercise decisions: exercise | comparable history/trend | latest exact record | slot and purpose | alternatives and tradeoffs | prescription and dose rationale | retain/change decision | progression and fallback trigger
- Session movement slots, exercise order/pairing rationale, removed exercises and coverage:
- Weekly muscle volume and counting assumptions:
- Future sessions: date | change/retain | reason
- Gate C statuses and evidence, commits:
- Outstanding unknowns/blockers and provisional decisions:
- Final verdict: fully reviewed / provisional / held
- Live app verification: verified / not verified (reason)
