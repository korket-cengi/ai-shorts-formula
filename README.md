# AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/korket-cengi/ai-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/korket-cengi/ai-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

A compact, repeatable formula for making AI Shorts (60s or under) that
another creator could rerun tomorrow: a lock on the hook (first 2 seconds),
a caption system, and a retention beat map — applied beat by beat to the
example Short "I Let My AI Farm a Testnet While I Slept". The program
writes the formula to `/output/entry.txt` (1–280 chars, deterministic).

## Run

```sh
node main.ts   # Node 22+, stdlib only
```

## The formula

See [`formula.txt`](formula.txt) (272 characters):

```
0-2s alarm 06:00 $ hid; VO 'AI farmed all night-how much?' Caps
word-by-word bold white, yellow $=payoff, low 3rd. 3-10s 02:00/03:30/05:00
1 line ea; 11-18s 1 fail; 19-24s rehook 'it broke'; 25-30s reveal+'sell?'
loops 06:00. CapCut/11Labs/AI 9:16 cut 1.5s. 3 locks daily.
```

How it maps to the five judging criteria:

- **Hook lock (0–2s):** phone alarm at 06:00 fills the frame, the wallet
  balance is hidden; the first spoken line is "AI farmed all night — how
  much?" The open loop is the hidden balance: the viewer stays to learn
  the number.
- **Caption system:** word-by-word captions, bold white, with `$` and
  numbers highlighted yellow because they are the payoff; placed in the
  lower third so the action above stays clear.
- **Retention beat map:** 3–10s the agent's moves at 02:00, 03:30 and
  05:00, one line each; 11–18s the one thing that went wrong; 19–24s
  re-hook ("it broke"); 25–30s the balance reveal plus the question
  tomorrow's Short answers ("sell?"), looping back to 06:00.
- **Tool chain:** CapCut (captions + cut), ElevenLabs (voice), AI
  generation, 9:16, cuts at most 1.5s.
- **Series:** the same three locks — hook, caption, beat map — repeat
  every day, so each Short is one more loop of the same formula.

## License

MIT — see [LICENSE](LICENSE).
