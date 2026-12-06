import { describe, expect, it } from 'vitest';
import { IPHO_PAPERS, IPHO_SOURCES, iphoParts } from '../src/data/ipho';
import { UZ } from '../src/i18n/uz';

describe('IPhO past papers (verified entries)', () => {
  it('starts with the 47th IPhO, Zürich 2016, as published', () => {
    const byCode = Object.fromEntries(IPHO_PAPERS.filter((p) => p.year === 2016).map((p) => [p.code, p]));
    expect(byCode.E1.title).toBe('Electrical conductivity in two dimensions');
    expect(byCode.E1.date).toBe('2016-07-12');
    expect(byCode.T1.title).toBe('Two Problems in Mechanics');
    expect(byCode.T2.title).toBe('Nonlinear Dynamics in Electric Circuits');
    expect(byCode.T3.title).toBe('Large Hadron Collider');
    for (const c of ['T1', 'T2', 'T3']) expect(byCode[c].date).toBe('2016-07-14');
    for (const p of Object.values(byCode)) expect(p.points).toBe(10);
  });
  it('parts add up to each section and each section to the paper', () => {
    for (const p of IPHO_PAPERS) {
      for (const s of p.sections) expect(Math.round(s.parts.reduce((a, x) => a + x.points, 0) * 10) / 10, `${p.id} ${s.id}`).toBe(s.points);
      expect(Math.round(p.sections.reduce((a, s) => a + s.points, 0) * 10) / 10, p.id).toBe(p.points);
      expect(new Set(iphoParts(p).map((x) => x.id)).size).toBe(iphoParts(p).length);
    }
  });
  it('every year has its official sources, and titles are translated', () => {
    for (const p of IPHO_PAPERS) {
      const src = IPHO_SOURCES[p.year];
      expect(src.archive.url).toMatch(/^https:\/\/www\.ipho-new\.org\//);
      expect(src.host.url).toMatch(/^https:\/\//);
      for (const x of [p.title, p.host, ...p.sections.map((s) => s.title)]) expect(UZ[x], x).toBeTruthy();
    }
  });
});

import { TOPIC_IMAGES, topicImage, paperImage } from '../src/data/topicImages';
import { COURSES } from '../src/data/curriculum';
import { existsSync } from 'node:fs';
describe('topic photographs', () => {
  it('every course has a credited photo with translated alt text and caption, and the files exist', () => {
    for (const c of COURSES) {
      expect(topicImage(c.id), c.id).toBeDefined();
      for (const u of c.units) expect(topicImage(c.id, u.id), u.id).toBeDefined();
    }
    expect(paperImage('ipho2016-t3')?.id).toBe('ipho-lhc');
    expect(topicImage('waves', 'waves-u4')?.id).toBe('waves-prism');
    expect(topicImage('waves', 'waves-u1')?.id).toBe('waves-ripple');
    for (const img of TOPIC_IMAGES) {
      expect(img.author.length).toBeGreaterThan(2);
      if (img.kind === 'ai-illustration') {
        // Made for PhyLingo: no outside source, and the credits page says "AI illustration".
        expect(img.sourceUrl).toBeNull();
        expect(UZ[img.licence], img.licence).toBeTruthy();
      } else {
        expect(img.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
        expect(img.licence === 'Public domain' || !!img.licenceUrl).toBe(true);
      }
      for (const s of [img.alt, img.caption]) expect(UZ[s], s).toBeTruthy();
      for (const f of [img.src, img.small]) expect(existsSync(`public${f}`), f).toBe(true);
    }
  });
  it('Uzbek text is Latin script throughout', () => {
    const cyr = Object.entries(UZ).filter(([, v]) => /[Ѐ-ӿ]/.test(v));
    expect(cyr.map(([k]) => k).slice(0, 5)).toEqual([]);
  });
});
