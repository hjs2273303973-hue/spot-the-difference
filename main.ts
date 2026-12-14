/**
 * Spot the Difference — entry point (Node 22+)
 *
 * The playable game is a single static file: game/index.html
 * It needs no network requests and no build step — open it in a desktop
 * browser and play with mouse + keyboard (H = hint, R = restart, N = next).
 *
 * Structure of game/index.html:
 *   - LEVELS: three procedurally drawn scenes (Sunny Park, Beach Day,
 *     Cozy Night City). Each level defines 9 differences with canvas
 *     coordinates and a draw(ctx, changed) function; Picture A is drawn
 *     with no changes applied, Picture B with all of them.
 *   - Scenes are painted with Canvas 2D primitives (gradients, ellipses,
 *     polygons) — no external images.
 *   - Clicking either picture checks the click against unfound
 *     differences: hits get a green ring marker + points (with a speed
 *     bonus), misses shake the board and cost 50 points.
 *   - HUD: level, remaining/found counter, score, timer, mistakes,
 *     progress bar. Hint button pulses a ring around a random unfound
 *     difference for 30 points.
 *   - Sound effects are synthesized with the WebAudio API (no audio files).
 *   - Completing a level awards a time bonus, confetti, and an overlay.
 *
 * Run `node main.ts` to print a summary, or serve the folder statically.
 */

interface LevelInfo {
  name: string;
  differences: number;
}

const levels: LevelInfo[] = [
  { name: "Sunny Park", differences: 9 },
  { name: "Beach Day", differences: 9 },
  { name: "Cozy Night City", differences: 9 },
];

function main(): void {
  console.log("Spot the Difference");
  console.log("Open game/index.html in a desktop browser to play.");
  for (const [i, level] of levels.entries()) {
    console.log(`  Level ${i + 1}: ${level.name} (${level.differences} differences)`);
  }
}

main();
