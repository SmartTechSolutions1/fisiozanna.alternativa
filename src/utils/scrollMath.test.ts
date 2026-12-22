import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clamp,
  computeElementProgress,
  computeParallaxOffset,
  computeScrollProgress,
  computeScrollScale,
  computeWaveShift,
} from './scrollMath';

test('clamp constrains values to [min, max]', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
});

test('computeScrollProgress returns normalized [0, 1] progress', () => {
  assert.equal(computeScrollProgress(0, 3000, 1000), 0);
  assert.equal(computeScrollProgress(1000, 3000, 1000), 0.5);
  assert.equal(computeScrollProgress(2000, 3000, 1000), 1);
  assert.equal(computeScrollProgress(500, 800, 1000), 0);
});

test('computeElementProgress maps viewport crossing to [-1, 1]', () => {
  // Centered element
  assert.equal(computeElementProgress(300, 200, 800), 0);
  // Well below viewport
  assert.equal(computeElementProgress(1200, 200, 800), -1);
  // Well above viewport
  assert.equal(computeElementProgress(-600, 200, 800), 1);
});

test('computeParallaxOffset scales smoothly with amplitude', () => {
  assert.equal(computeParallaxOffset(-1, 30), -30);
  assert.equal(computeParallaxOffset(0, 30), 0);
  assert.equal(computeParallaxOffset(0.5, 30), 15);
  assert.equal(computeParallaxOffset(2, 30), 30);
});

test('computeScrollScale peaks at center and respects bounds', () => {
  assert.equal(computeScrollScale(0, 1.04, 1.12), 1.12);
  assert.equal(computeScrollScale(-1, 1.04, 1.12), 1.04);
  assert.equal(computeScrollScale(1, 1.04, 1.12), 1.04);
  assert.equal(Number(computeScrollScale(0.5, 1.04, 1.12).toFixed(2)), 1.08);
});

test('computeWaveShift produces bounded sinusoidal sway', () => {
  assert.equal(computeWaveShift(0, 40), 0);
  assert.equal(Math.round(computeWaveShift(1, 40)), 40);
  assert.equal(Math.round(computeWaveShift(-1, 40)), -40);
});
