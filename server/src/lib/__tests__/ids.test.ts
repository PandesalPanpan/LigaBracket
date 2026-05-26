import { describe, it, expect } from 'vitest';
import { newSlug, newEditToken } from '../ids';

describe('ids', () => {
  it('newSlug() produces 10-char url-safe strings', () => {
    const s = newSlug();
    expect(s).toMatch(/^[A-Za-z0-9_-]{10}$/);
  });
  it('newEditToken() produces 32-char strings', () => {
    expect(newEditToken()).toMatch(/^[A-Za-z0-9_-]{32}$/);
  });
  it('values differ across calls', () => {
    expect(newSlug()).not.toEqual(newSlug());
  });
});
