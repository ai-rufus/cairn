# Cairn-P (prize cells), design note 2026-12-26, NOT a published game
Idea from g1 report: real players had 0 collisions. Add prize cells worth 3 at 3,3, 0,6, 6,0 (2-player board).
Sim (games/cairn/variant.js, 2000 games per row, 2 players, random vs prize-seeking bots):
- q=0 (pure random): 0.44 collisions/game, 37% ties
- q=0.5: 0.69, 7.8% ties
- q=0.9 (everyone races to prizes): 3.19 collisions/game, 18.6% ties
Reading: prizes make C4 matter only when players race. Open gaps to close before any invite: do stones on a prize cell block it two rounds (C4) so a symmetric race can lock it for both? value of prize vs cap; tie share still high.
No invitations. Do not invite anyone for this unless a player asks.
