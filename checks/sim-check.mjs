// Run the storm that ../index.html runs: the block between // SIM-START and // SIM-END is cut out of the page and
// evaluated here, so these checks exercise the page's own code.
// Usage: node sim-check.mjs
//        control: node control-sim.mjs (same check with the clicked position ignored by strike; must fail)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function pageSim() {
  const src = readFileSync(fileURLToPath(new URL('../index.html', import.meta.url)), 'utf8');
  const m = src.match(/\/\/ SIM-START[\s\S]*?\/\/ SIM-END/);
  assert.ok(m, 'SIM-START ... SIM-END block not found in index.html');
  return m[0];
}

export function check(code) {
  const S = new Function(`${code}
    return { makeScene, strike, stepScene, drawScene, HORIZON, NT, DROPS, DROPS_LIGHT, MAX_RIPPLES, RIPPLE_S };`)();
  const A = 16 / 9, DT = 1 / 30;
  const run = (sc, seconds) => { for (let i = 0; i < seconds * 30; i++) S.stepScene(sc, DT, A); };
  const quiet = () => { const sc = S.makeScene(); sc.nextBolt = 1e9; return sc; };

  const a = S.makeScene(), b = S.makeScene();
  run(a, 20); run(b, 20);
  assert.equal(JSON.stringify(a), JSON.stringify(b), 'same seed gave different storms');
  assert.equal(a.terraces.length, S.NT);
  assert.equal(a.drops.length, S.DROPS);

  const w = quiet();
  let ripples = 0;
  for (let i = 0; i < 60 * 30; i++) {
    S.stepScene(w, DT, A);
    ripples = Math.max(ripples, w.ripples.length);
    assert.ok(w.ripples.length <= S.MAX_RIPPLES, `${w.ripples.length} ripples`);
    for (const p of w.ripples) assert.ok(p.age < S.RIPPLE_S, `a ripple outlived RIPPLE_S (${p.age})`);
  }
  assert.ok(ripples > 10, `only ${ripples} ripples at most`);
  for (const d of w.drops) assert.ok(Number.isFinite(d.x + d.y) && d.y < d.g && d.g > S.HORIZON, `bad drop ${JSON.stringify(d)}`);
  for (const c of w.clouds) assert.ok(c.x >= -0.3 && c.x <= 1.3, `a cloud drifted to ${c.x}`);

  const s = quiet();
  S.strike(s, 0.3);
  assert.equal(s.bolt.pts[0][0], 0.3, 'the bolt did not start where the click was');
  assert.equal(s.bolt.pts.length, 15);
  assert.equal(s.bolt.fork.length, 5);
  assert.equal(s.flash, 1);
  assert.equal(s.strikes, 1);
  let second = 0;
  while (s.bolt) {
    const again = s.bolt.again;
    S.stepScene(s, DT, A);
    if (again && s.bolt && !s.bolt.again) second = s.flash;
  }
  assert.ok(second >= 0.7, `the second flash did not lift the light back to 0.7 (${second})`);
  run(s, 1);
  assert.equal(s.flash, 0, 'the flash did not fade');

  const heavy = S.makeScene(), light = S.makeScene();
  light.heavy = false;
  run(heavy, 120); run(light, 120);
  assert.ok(heavy.strikes >= 9 && heavy.strikes <= 25, `${heavy.strikes} strikes in 120 s of heavy rain`);
  assert.ok(light.strikes >= 4 && light.strikes < heavy.strikes, `${light.strikes} strikes in 120 s of light rain`);

  const draw = (sc, W, H) => {
    const rects = [];
    S.drawScene({ rect: (x, y, rw, rh, c) => {
      assert.ok(Number.isFinite(x + y + rw + rh + c[0] + c[1] + c[2]) && rw >= 0 && rh >= 0, `bad rect ${[x, y, rw, rh, c]}`);
      rects.push(c);
    } }, W, H, sc, 3);
    return rects;
  };
  for (const [W, H] of [[320, 180], [90, 334]]) {
    const calm = quiet();
    run(calm, 3);
    const heavyRects = draw(calm, W, H);
    calm.heavy = false;
    const lightRects = draw(calm, W, H);
    assert.ok(lightRects.length > 1000, `only ${lightRects.length} rects at ${W}x${H}`);
    assert.ok(heavyRects.length > lightRects.length, 'heavy rain drew no more than light rain');
    S.strike(calm, 0.5);
    const lit = draw(calm, W, H);
    assert.ok(lit[0][0] > heavyRects[0][0] + 50, 'the lightning did not brighten the sky');
  }
  return { heavy: heavy.strikes, light: light.strikes };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = check(pageSim());
  console.log(`ok: storm, ripples, bolts and drawing; strikes in 120 s: heavy ${r.heavy}, light ${r.light}`);
}
