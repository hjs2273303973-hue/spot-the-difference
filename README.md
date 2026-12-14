# 🔍 Spot the Difference

A complete spot-the-difference game in a single static HTML file.
No network requests, no external images, no build step — just open
`game/index.html` in a desktop browser and play.

![Level 1 — Sunny Park](screenshots/level1-park.png)

## How to play

- Two near-identical pictures sit side by side. Each level hides **9 differences**.
- Click a difference on **either** picture to mark it with a green ring.
- The HUD tracks remaining/found count, score, timer and mistakes, with a progress bar.
- Faster finds earn bonus points; wrong clicks shake the board and cost 50 points.
- Stuck? The **Hint** button pulses a ring around an unfound difference (−30 points).
- Keyboard: `H` hint · `R` restart · `N` next level.

## Levels

1. **Sunny Park** — sun, cloud, apples, balloon, bird, dog collar…
2. **Beach Day** — sailboat, lighthouse, umbrella, crab, palm coconuts…
3. **Cozy Night City** — moon, café sign, clock tower, street lamp, cat…

![Level 2 — Beach Day](screenshots/level2-beach.png)
![Level 3 — Cozy Night City](screenshots/level3-city.png)

## Tech

- Scenes are drawn procedurally with Canvas 2D (gradients and primitives);
  Picture B is the same drawing code with the level's changes applied.
- Sound effects are synthesized with the WebAudio API — no audio files.
- `main.ts` (Node 22+) documents the structure; run `node main.ts` for a summary.

## License

MIT — see [LICENSE](LICENSE).
