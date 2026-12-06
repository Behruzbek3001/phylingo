import { describe, expect, it } from 'vitest';
import { safeNext, signInPath } from '../src/utils/nav';

describe('sign-in destination (v7)', () => {
  it('keeps a path inside PhyLingo, including My reports', () => {
    expect(safeNext('/help/reports')).toBe('/help/reports');
    expect(safeNext(decodeURIComponent(signInPath('/friends/chat/p-1').split('next=')[1]))).toBe('/friends/chat/p-1');
    expect(safeNext('/invite/abc_DEF-123')).toBe('/invite/abc_DEF-123');
  });
  it('never sends the student to another site or back to the account page', () => {
    for (const bad of ['https://evil.example', '//evil.example', '/\\evil.example', 'javascript:alert(1)', '/account', '/account?next=/x', '', null, '/<script>']) expect(safeNext(bad as string | null), String(bad)).toBeNull();
  });
});
