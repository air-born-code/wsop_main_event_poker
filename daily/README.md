# One chapter a day

One Day of the 100-day programme is improved each day, in order, starting with Day 1 on 28 December 2026.
Day 100 is due on 6 April 2027 if no day is missed.

## Each run

1. Take the first Day below not marked done. Do one Day only.
2. Read its lesson and drill in `wsop-phaseN-study.html`, and its entry in `wsop-100-day-plan.md`.
3. Recalculate every number: combos, percentages, pot odds, break-even points, stack depths. Look up facts about
   the Main Event or a player's hand. Leave out anything that can't be supported.
4. Improve the lesson where it is thin, wrong or vague. Worked examples and tables beat more words. If it is
   already good, fix only what needs it and say so. Pages stay in plain style with the existing headings and helpers.
5. Improve the drill: one clearly best answer, believable wrong ones, and explanations that teach. Usually 8–10
   questions. Gauntlet and exam days draw from other Days, so check those questions instead.
   Look in `Hand history/youtube_hands_by_day.md`, if it exists, for hands matched to this Day. Check a hand's cards and
   action at its sources before using it (nobody has watched the videos, so leave out hands whose clip is doubtful in
   the notes), link the video, and mark it as used in `Hand history/wsop_youtube_hands.csv`.
6. Run `node daily/check.js <day> <folder>` and look at both screenshots.
7. Update the log below, commit, and push the working branch. If the checks passed, publish: fast-forward `main` to the
   branch and push it, never with force. Approved on 29 December 2026 for each finished chapter. If `main` has moved on,
   merge it into the branch and check again first.
8. Confirm the Production deployment for that commit succeeded
   (`gh api repos/air-born-code/wsop_main_event_poker/deployments`, then its `statuses`).
9. Send the email. It opens with links to https://wsop-main-event-poker.vercel.app and to today's Day on it, and says
   whether publishing was confirmed.

Never change `localStorage` keys or Day numbers: they hold saved progress.

## Log

| Day | Date | What changed |
|---|---|---|
| 1 | 2026-12-28 | Added 2026 bubble facts, a Day 1 stack-melt table, the equity cost of no re-entry, and a leak self-test. Corrected the claim that blinds barely matter early. Drill 8 → 10 questions. |
| 2 | 2026-12-29 | Recounted all ranges (correct). Rebuilt the answer to a 3-bet by seat: the old plan 4-bet hands LJ and HJ never open, and kept only 22% of button opens against a stated 45–50%. Added steal break-even maths and five live habits. Drill 8 → 11 questions. No matched hand yet. |
| 3 | 2026-12-30 | Big blind v small blind widened from 26% to 51% (text and grid): folding 74% let a 3x raise profit with any two cards. Added odds of a big hand behind you by seat, an early-position answer to a 3-bet, a small-blind limp option, and equities. Drill 8 → 11 questions. No matched hand yet. |
| 4 | 2026-12-31 | Combo counts recounted (correct). Added what to do when 4-bet, a range against early opens, a worked bluff calculation, blocker counts and AQo equities. Drill 8 → 11 questions. YT-001 (Hellmuth v Chan) left out: betting and board could not be confirmed. |
| 5 | 2027-01-01 | Big blind v cutoff widened from 26% to 40%, and separate early (17%) and button (50%) ranges added, in text and grid. Added price by raise size, the "how much equity must I keep" test, and adjustments for size, callers and short stacks. Drill 8 → 11 questions. Ranges are estimates, not solver output. No matched hand yet. |
| 6 | 2027-01-02 | Board claims replaced with calculated equities and big-hand shares for 8 flops (K83r is only 51–49, not a board the raiser "smashes"). Added folds needed by bet size, a turn plan after being called, out-of-position advice and a 30-flop drill. Drill 8 → 11 questions. No matched hand yet. |

## Noted for later Days

- Table helper: the first column prints in capitals, so never put hands like K8o there.
- Day 64: says the bubble is "around Level 17"; it burst in Day 4's opening level in 2026.
- Days 52, 53 and 65: the 2026 final table was played 3–5 August, weeks after the field reached it.
