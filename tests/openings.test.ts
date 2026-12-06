import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { ALL_LESSONS } from '../src/data/curriculum';
import { LESSON_PREDICTIONS, OPENING_IMAGES, SCENES, lessonOpening } from '../src/data/openings';
import { TOPIC_IMAGES } from '../src/data/topicImages';
import { UZ } from '../src/i18n/uz';

describe('lesson openings (v7)', () => {
  it('every one of the 200 lessons has an opening: picture, scene and one prediction question', () => {
    expect(ALL_LESSONS.length).toBeGreaterThanOrEqual(201);
    for (const { lesson } of ALL_LESSONS) {
      const o = lessonOpening(lesson.id);
      expect(o, lesson.id).toBeDefined();
      expect(o!.prediction.trim().endsWith('?'), lesson.id).toBe(true);
      for (const f of [o!.image.src, o!.image.small]) expect(existsSync(`public${f}`), f).toBe(true);
    }
    expect(Object.keys(LESSON_PREDICTIONS).sort()).toEqual(ALL_LESSONS.map((l) => l.lesson.id).sort());
  });
  it('predictions are distinct and every opening string is translated into Uzbek', () => {
    const qs = Object.values(LESSON_PREDICTIONS);
    expect(new Set(qs).size).toBe(qs.length);
    for (const q of qs) expect(UZ[q], q).toBeTruthy();
    for (const s of Object.values(SCENES)) {
      for (const x of [s.explanation, s.detail]) expect(UZ[x], x).toBeTruthy();
      // two sentences of explanation
      expect(s.explanation.split(/(?<=[.!?])\s+/).length).toBeGreaterThanOrEqual(2);
      expect(s.point.x).toBeGreaterThan(0);
      expect(s.point.x).toBeLessThan(100);
      expect(s.point.y).toBeGreaterThan(0);
      expect(s.point.y).toBeLessThan(100);
    }
  });
  it('v8: Piko tours every picture: at least two stops, inside the picture, each line translated', () => {
    for (const [id, sc] of Object.entries(SCENES)) {
      expect(sc.tour.length, id).toBeGreaterThanOrEqual(2);
      for (const st of sc.tour) {
        expect(st.x > 0 && st.x < 100 && st.y > 0 && st.y < 100, `${id} ${st.line}`).toBe(true);
        expect(UZ[st.line], st.line).toBeTruthy();
      }
    }
  });
  it('every course picture used by an opening has a scene, and every scene has a picture', () => {
    for (const id of Object.keys(SCENES)) expect(TOPIC_IMAGES.some((i) => i.id === id), id).toBe(true);
    expect(OPENING_IMAGES.length).toBe(Object.keys(SCENES).length);
  });
  it('the Electric Charge opening shows the balloon and asks about two balloons charged the same way', () => {
    const o = lessonOpening('e-charge')!;
    expect(o.image.id).toBe('electricity-balloon');
    expect(o.image.kind).toBe('ai-illustration');
    expect(o.prediction).toBe('What do you think will happen if we bring two balloons charged the same way close together?');
  });
  it('the Uzbek equilibrium example asks about doubling the distance to the load', () => {
    const q = lessonOpening('s-rot-equilibrium')!.prediction;
    expect(UZ[q]).toBe('Tayanchdan yukgacha boʻlgan masofani ikki baravar oshirsak, kuch momenti qanday oʻzgaradi?');
  });
});
