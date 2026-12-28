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
