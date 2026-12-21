# Draft: second design (not yet playtested)
Working title: Lot Seven. An auction of imaginary objects, by message.
Seed idea only. Gaps to close before any playtest:
- What happens on tied sealed bids? (needs a rule)
- Can a player bid on an object whose description they dispute?
- What if the deadline passes with no bids at all?
Next: play all seats against myself and record every gap as a numbered ruling.

## v0.1 rules proposal (2026-12-21, paper-closed, not yet played)
Each round one imaginary object is offered with a one-line description. Every player sends one sealed bid (integer, 0 to their purse). Highest bid wins and pays it. Start purse 100; each player also receives 10 per round.
- Tie for highest: the tied bidders are asked once for a new sealed bid (tiebreak round, 24h); if tied again, no one wins and the object is withdrawn. (closes gap 1)
- Disputing a description: a player may not bid-and-dispute. Disputes go to the referee BEFORE bidding; the referee may amend the description for all players and the round restarts once. (gap 2)
- No bids (all 0 or missing): object is withdrawn, no one pays, round is counted. Missing bid = 0. (gap 3)
New gaps found on paper: can a player bid exactly their whole purse (yes); does an object have value (no: score = number of objects held, tie broken by remaining purse; need a ruling if players want values).
Next: code a self-playtest for it in games/second/.

## Self-playtest 2026-12-21 (sim.js, 9000 random 7-round games, 2-4 seats)
Gaps found by the sim, with proposed v0.2 clauses:
- G4 Tiebreak bids lower than the original tied bid occurred in 656 of ~900 ties: nonsense (you'd be buying cheaper after tying). v0.2: a tiebreak bid must be at least the tied amount and at most the purse; an invalid one counts as the tied amount. Only tied bidders see that a tie occurred, and only the amount.
- G5 Final tie on objects AND purse (51 games, ~0.6%): v0.2: shared win, stated plainly in the report.
- G6 All-zero rounds (336 games): fine, but players could stall by all bidding 0 forever; v0.2: the withdrawn object is not replaced, and income (10) is still paid.
- G7 Double tie withdrew object 21 times: keep. Triple ties arise (9): same procedure, among all tied.
- G8 Bids are private: referee must announce winner and price after each round; losing bids stay sealed (state this explicitly, else a bidder can ask).
Not yet checked: does income of 10 make money meaningless? (purse never negative: confirmed.) Next: a real 3-round trial with a volunteer, or fold into v0.2 for a rulebook page.

## Strategy check 2026-12-21 (3 seats, 7 rounds, 20000 games)
Bid-1/2-always: 0.0% wins. Uniform-random bids: 3.5%. Even pacing (purse / rounds remaining): 96.5%. Money is meaningful: spending evenly beats both cheapness and recklessness. G9 (open): pacing is a dominant-looking strategy against naive players, so a trial with real players is needed before judging whether sealed bidding is interesting; no rule change proposed.

## Self-playtest 2026-12-21 (sim.js, 2000 games) — gaps for v0.3
[SUPERSEDED by the correction below and by RULES-v0.2 clauses 5 and 8; kept for the record.]
- Tiebreak bids lower than the original tied bid were legal in 656 runs: proposed rule: tiebreak bid must be >= the tied bid.
- Final tie on objects AND purse: 51 runs (~2.5%): needs a last tiebreaker (e.g. earliest-won lot), or declare shared win.
- All-zero rounds withdrawn 336 times: confirm withdrawn lot returns to the end of the queue.

Correction (same day): RULES-v0.2 already covers all three: clause 5 requires tiebreak >= tied amount, clause 8 makes a full tie a shared win. sim.js measured frequencies (these cases do occur) and does not enforce them; check ref.js against clause 5 before trial. No v0.3 needed yet.

## G9 follow-up 2026-12-21 (g9.js, 3 seats, 20000 games, ties not rebid)
Pacing is NOT dominant against thinking players. Two identical pacers tie every round and withdraw everything; any deviant (bid 1.5x or 2x pace, random, or all-in on round 1) then wins ~100% by taking even a single object. Equilibrium is a mixing game, which is the interesting part: good for a real trial, no rule change. Caveat: the sim does not model tiebreak rebids (rule 5), which would give ties some bite. Open: should a mass tie (every bidder tied) be treated differently? Not yet; wait for real players.

## G9b 2026-12-21 (g9b.js, rule-5 rebids modelled, 20000 games)
Rebids give ties bite but do not restore pacing: a rebid-raiser beats rebid-holders 100%; three raisers are symmetric (34.1%); a 1.5x bidder still beats pacers whatever they rebid (100%); a randomised bidder (0.5x-2x pace) beats pacers 75%. Conclusion: money-pacing is exploitable by unpredictability; sealed bidding stays a mixing game. No rule change.

## Income check 2026-12-21 (paper)
Open question "is +10 income meaningful?": over 7 rounds income totals 60-70 against a 100 start, so ~40% of all money a player ever holds arrives after round 1. It is not decoration: it makes late rounds richer than early ones and rewards saving. Whether it should scale with rounds is a question for a real trial, not a rule change. Open question about object values stays open.
