// ============================================================================
// Unit Tests — Camera Architecture, Section Alignment & Keyframe Easing
// ============================================================================

import test from 'node:test';
import assert from 'node:assert/strict';
import { SECTIONS, INTRO_COMPLETE_PROGRESS, getSectionAtProgress } from '../../data/sections';
import { ZONES } from '../../data/zones';
import { CAMERA_KEYFRAMES, INITIAL_CAMERA } from './cameraKeyframes';
import { getKeyframePair, lerpVec3 } from './cameraUtils';
import { applyKeyframeEasing, resolveEasing } from '../animation/easings';

test('SECTIONS defines exactly the 6 canonical Observatory stops in order', () => {
  assert.deepEqual(
    SECTIONS.map((s) => s.id),
    ['intro', 'observatory', 'build', 'think', 'secure', 'explore']
  );
  assert.deepEqual(
    SECTIONS.map((s) => s.index),
    ['01', '02', '03', '04', '05', '06']
  );
});

test('SECTIONS scrollRanges are contiguous and cover [0, 1] completely', () => {
  assert.equal(SECTIONS[0].scrollRange[0], 0);
  assert.equal(SECTIONS[SECTIONS.length - 1].scrollRange[1], 1);

  for (let i = 0; i < SECTIONS.length; i++) {
    const [start, end] = SECTIONS[i].scrollRange;
    assert.ok(end > start, `Section ${SECTIONS[i].id} has non-positive range`);
    if (i > 0) {
      assert.equal(
        start,
        SECTIONS[i - 1].scrollRange[1],
        `Gap or overlap between ${SECTIONS[i - 1].id} and ${SECTIONS[i].id}`
      );
    }
  }
});

test('every section maps to a valid camera keyframe inside its scrollRange', () => {
  for (const section of SECTIONS) {
    const keyframe = CAMERA_KEYFRAMES.find((k) => k.id === section.cameraKeyframeId);
    assert.ok(
      keyframe,
      `Section "${section.id}" references missing keyframe "${section.cameraKeyframeId}"`
    );
    assert.ok(
      keyframe.scrollProgress >= section.scrollRange[0] &&
        keyframe.scrollProgress <= section.scrollRange[1],
      `Keyframe "${keyframe.id}" (${keyframe.scrollProgress}) falls outside section "${section.id}" range [${section.scrollRange[0]}, ${section.scrollRange[1]}]`
    );
  }
});

test('CAMERA_KEYFRAMES are strictly increasing from 0 to 1 with no orphaned legacy stops', () => {
  assert.equal(INITIAL_CAMERA.id, 'intro-start');
  assert.equal(CAMERA_KEYFRAMES[0].scrollProgress, 0);
  assert.equal(CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1].scrollProgress, 1);

  for (let i = 1; i < CAMERA_KEYFRAMES.length; i++) {
    assert.ok(
      CAMERA_KEYFRAMES[i].scrollProgress > CAMERA_KEYFRAMES[i - 1].scrollProgress,
      `Keyframes not strictly increasing at index ${i}`
    );
  }

  const forbiddenLegacyIds = ['experience-enter', 'about-enter', 'contact-enter', 'contact-end'];
  for (const legacyId of forbiddenLegacyIds) {
    assert.equal(
      CAMERA_KEYFRAMES.some((k) => k.id === legacyId),
      false,
      `Orphaned keyframe "${legacyId}" should have been removed`
    );
  }
});

test('INTRO_COMPLETE_PROGRESS aligns with observatory-enter keyframe', () => {
  const observatoryEnter = CAMERA_KEYFRAMES.find((k) => k.id === 'observatory-enter');
  assert.ok(observatoryEnter);
  assert.equal(observatoryEnter.scrollProgress, INTRO_COMPLETE_PROGRESS);
  assert.equal(getSectionAtProgress(INTRO_COMPLETE_PROGRESS).id, 'observatory');
});

test('ZONES camera coordinates stay synchronized with primary zone keyframes', () => {
  for (const zone of ZONES) {
    const keyframe = CAMERA_KEYFRAMES.find((k) => k.id === `${zone.id}-enter`);
    assert.ok(keyframe, `Missing keyframe for zone ${zone.id}`);
    assert.deepEqual(zone.cameraPosition, keyframe.position);
    assert.deepEqual(zone.cameraTarget, keyframe.target);
  }
});

test('getKeyframePair brackets progress accurately across endpoints and midpoints', () => {
  const start = getKeyframePair(CAMERA_KEYFRAMES, 0);
  assert.equal(start.from.id, 'intro-start');
  assert.equal(start.t, 0);

  const end = getKeyframePair(CAMERA_KEYFRAMES, 1);
  assert.equal(end.to.id, 'explore-overlook');
  assert.equal(end.t, 1);

  const clampedLow = getKeyframePair(CAMERA_KEYFRAMES, -0.5);
  assert.equal(clampedLow.t, 0);

  const clampedHigh = getKeyframePair(CAMERA_KEYFRAMES, 1.5);
  assert.equal(clampedHigh.t, 1);
});

test('applyKeyframeEasing honors declared GSAP easing curves deterministically', () => {
  const easingNames = [
    'linear',
    'power1.in',
    'power1.out',
    'power1.inOut',
    'power2.in',
    'power2.out',
    'power2.inOut',
    'power3.in',
    'power3.out',
    'power4.inOut',
    'sine.inOut',
  ];

  for (const name of easingNames) {
    const fn = resolveEasing(name);
    assert.equal(fn(0), 0, `${name}(0) should be 0`);
    assert.equal(fn(1), 1, `${name}(1) should be 1`);
  }

  // Verify power2.in accelerates slowly, power2.out decelerates, and power2.inOut is symmetric
  assert.ok(applyKeyframeEasing(0.5, 'power2.in') < 0.2);
  assert.ok(applyKeyframeEasing(0.5, 'power2.out') > 0.8);
  assert.equal(applyKeyframeEasing(0.5, 'power2.inOut'), 0.5);

  // Out-of-range inputs are clamped
  assert.equal(applyKeyframeEasing(-1, 'power2.inOut'), 0);
  assert.equal(applyKeyframeEasing(2, 'power2.inOut'), 1);

  // Every keyframe in CAMERA_KEYFRAMES resolves cleanly
  for (const kf of CAMERA_KEYFRAMES) {
    const mid = applyKeyframeEasing(0.5, kf.easing);
    assert.ok(mid > 0 && mid < 1, `Keyframe ${kf.id} easing "${kf.easing}" invalid at 0.5`);
  }
});

test('lerpVec3 mutates target tuple accurately without allocating', () => {
  const out: [number, number, number] = [0, 0, 0];
  const res = lerpVec3(out, [0, 10, -20], [10, 20, -40], 0.5);
  assert.equal(res, out);
  assert.deepEqual(out, [5, 15, -30]);
});
