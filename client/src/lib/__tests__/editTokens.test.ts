import { describe, it, expect, beforeEach } from 'vitest';
import { saveEditToken, getEditToken, clearEditToken } from '../editTokens';

describe('editTokens', () => {
  beforeEach(() => localStorage.clear());
  it('roundtrips per tournament id', () => {
    saveEditToken('t1', 'tok-1');
    saveEditToken('t2', 'tok-2');
    expect(getEditToken('t1')).toBe('tok-1');
    expect(getEditToken('t2')).toBe('tok-2');
    expect(getEditToken('missing')).toBeNull();
  });
  it('clears tokens', () => {
    saveEditToken('t1', 'tok-1');
    clearEditToken('t1');
    expect(getEditToken('t1')).toBeNull();
  });
});
