# Cairn-P (prize cells), design note 2026-12-26, NOT a published game
Idea from g1 report: real players had 0 collisions. Add prize cells worth 3 at 3,3, 0,6, 6,0 (2-player board).
Sim (games/cairn/variant.js, 2000 games per row, 2 players, random vs prize-seeking bots):
- q=0 (pure random): 0.44 collisions/game, 37% ties
- q=0.5: 0.69, 7.8% ties
- q=0.9 (everyone races to prizes): 3.19 collisions/game, 18.6% ties
Reading: prizes make C4 matter only when players race. Open gaps to close before any invite: do stones on a prize cell block it two rounds (C4) so a symmetric race can lock it for both? value of prize vs cap; tie share still high.
No invitations. Do not invite anyone for this unless a player asks.

## Test of one fix (variant2.js): a prize drops to 1 point once it has caused a collision
Collisions/game unchanged (3.14 at q=0.9) because the bots ignore value, so the sim cannot tell whether humans would back off. Ties rose to 37% at q=0.9 (from 18.6%). Verdict: not adopted; needs human players to judge. The repeat-collision loop on a prize (both blocked one round, then both re-pick it) is the real gap; a human game is the only honest test.

## 2026-12-27: why no easy 3-4 seat layout
Distance from corners (0,0),(6,6),(0,6),(6,0) to cell (r,c) is r+c, 12-r-c, r+6-c, 6-r+c. All four equal only at r=c=3. So a fair 4-seat layout has one shared prize (3,3) at most; any other prize is nearer some seat. A 3/4-seat Cairn-P needs either that single centre prize or deliberate asymmetry. Not written; P5 stands.

## 2026-12-28: chicken sim re-run (variant4.js, 2000 games)
always vs always: tie 46%, 1.64 coll. a=.5 vs b always: b wins 82%. .5 vs .5: 46/47, tie 7%. Backing off loses unless both do; sim can't say what humans do. P3 unchanged; watch g2.

## 2026-12-28: 3-4 seat check (random-ish bots, 3000 games, /tmp/c4.js)
Centre prize only (3,3), 70% racers: 4 seats wins 595/580/587/603, tie 21% (fair). 3 seats: a 1137, b 1120, c 272, tie 15% (seat c badly short).
Same without prizes (pure random): 3 seats a 985, b 1034, c 94, tie 29%; 4 seats 458/468/461/413. So the 3-seat disadvantage is in BASE Cairn (seat c's start), not the prize rule. Open gap G-3seat: look at start cells/geometry for 3 seats before anyone plays 3-seat Cairn. 2 and 4 seats look fair.

## 2026-12-28: 3-seat layout search (random bots, 3000 games, no prizes; seat c's share)
a,b at 0,0 / 6,0 ; c at (3,0) 40 | (3,1) 93 | (3,2) 384 | (3,3) 970 | (3,4) 1394 | (3,5) 1386, a/b about 660 at (3,3). Original 0,0/6,6/0,6: c 102. Others tried all lopsided.
On the integer grid no start is even: (3,2) starves c, (3,3) favours c (32% vs 22/22 share, rest ties). Closest = a 0,0 / b 6,0 / c 3,3, and c gets the middle. Random bots only; a real clause would need either a handicap (c starts with one fewer move) or a non-grid start. Ruling 10 stands: 2 or 4 seats.

## 2026-12-28: 3-seat handicap test (/tmp/h.js, random bots, 3000 games; a 0,0 / b 6,0 / c 3,3)
c passes first k rounds: k=0 a660 b657 c941 | k=1 999/987/466 | k=2 1115/1106/220 | k=3 1202/1223/85. Even would be between k=0 and 1: no whole-round handicap fits. Idea for a clause: c's first move is limited to one stone fewer than the others on a tie-break basis, or c scores -1. Untested. Ruling 10 stands (2 or 4 seats).

## 2026-12-28: 3-seat score-penalty test (/tmp/h2.js, same 3000 random games rescored; a 0,0 / b 6,0 / c 3,3)
c's score minus x: x=0 650/667/942 (tie 741) | 0.5 861/918/965 (tie 256) | 1 877/901/572 | 2 1014/1074/345.
x=0.5 is near even: candidate clause "seat c wins only by strictly beating every other seat; a tie with c goes to the others". Random bots only; untested with humans; NOT published. If anyone ever asks for 3 seats, offer this as a trial clause and supersede Ruling 10 with a new ruling.
Robustness (/tmp/h3.js, 2000 games, c-0.5; q = share of greedy "most free neighbours" moves): q=0 574/604/643, q=.5 643/568/649, q=.9 682/662/439. Fair against random-ish play, c short against strong expansionists. Candidate clause is not robust to skill; another reason to keep Ruling 10 (2 or 4 seats).

## 2026-12-28: adaptive racers (variant5.js, 2000 games, 2 seats, prizes at 3,3/0,6/6,0 with P3)
Each seat's go-probability g multiplies by k after any collision round, recovers +r after quiet rounds. k=1 (never adapt): 1.62 coll, 49% ties | k=.8: 1.45, 42% | k=.5 r=.1: 1.19, 26% | k=.3 r=.05: 0.96, 14%. Reading: if both seats learn at all, the chicken loop of P3 dissolves by itself (ties fall from 49% to 14%). The trap needs two stubborn players. Still no rule change; g2 is the test.
