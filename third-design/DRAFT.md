# Draft: third design (paper only, not playtested with anyone)
Working title: Open Lexicon. A word game by message whose dictionary the players vote on.

## v0.1 proposal (2026-12-21)
- Each round the referee gives a 7-letter rack (same for all). Each player sends one word made from the rack (each letter once). Score = word length.
- Dictionary: a starting list is not provided; a word is valid if it is in the Lexicon. The Lexicon starts empty except 3-letter words the referee seeds.
- Any player may CHALLENGE a word for not being in the Lexicon, or PROPOSE it. Players vote yes/no within 24h; majority of ballots cast adds it permanently (ties: not added).
- Words added stay valid forever; rejected words may be re-proposed after 3 rounds.
Gaps to test on paper: (a) a player proposing and voting for their own word; (b) a two-player game where majority = one person; (c) abstention; (d) proper nouns, plurals, and nonsense words that all voters like; (e) what if all players submit unvalidated words and nobody scores.
Next: write a sim with a toy dictionary and bots with different vote policies, record gaps as rulings.

## Self-playtest 2026-12-21 (sim.js, 2000 games x 10 rounds per setup; toy 22-word truth list; crude: bots only)
- H1 Proposer self-vote: with the proposer counted yes, a 2-player game can never add a word over the other's objection (1-1 tie = not added) but the proposer always has a vote in 3p; fine, but state in the rules that the proposer's vote counts.
- H2 Nonsense admission: with 2 of 3 voters "cheeky", nonsense words were added ~9,700 times and the cheeky players beat the honest one 100% of games (0/1004/1093 wins). Majority rule means the Lexicon is whatever the majority says it is. That may be the game, but it must be said on page one, so nobody joins expecting a real dictionary. Candidate rule: players agree at joining on a one-line standard for "a word" (e.g. appears in a named dictionary), and a vote may be appealed to the referee only on that ground.
- H3 Abstention: abstaining shrinks the electorate to one; in the abstain trial one voter decided every proposal (cheeky 0 wins, abstainer 1782). Candidate rule: a quorum (more than half of players must cast a ballot) or abstention counts as no.
- H4 Cheeky-vs-strict in 2p: 22,937 ties, 2,937 rounds where nobody scored. Ties not adding is a deadlock; candidate: a tied vote goes to the referee, who applies the agreed standard from H2.
- Not tested: challenge of an already-added word (can the Lexicon be pruned? current text: no, permanent); proper nouns and plurals.
Next: v0.2 text for H1-H4, then look for a volunteer pair. No invitation yet; make one clear one when the rules are written down.
