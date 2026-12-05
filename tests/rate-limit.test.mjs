import { describe, test, expect } from 'bun:test';
import { createRateLimiter, readBoundedJson } from '../src/lib/rate-limit.ts';

describe('bounded public request handling', () => {
  test('refuses requests beyond the per-client quota and resets only after expiry', () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow('one', 100)).toBe(true); expect(allow('one', 200)).toBe(true); expect(allow('one', 300)).toBe(false);
    expect(allow('two', 300)).toBe(true); expect(allow('one', 1200)).toBe(true);
  });
  test('a full map cannot reset an existing client quota', () => {
    const allow = createRateLimiter(1, 1000, 2);
    expect(allow('one', 100)).toBe(true); expect(allow('two', 100)).toBe(true); expect(allow('three', 100)).toBe(false);
    expect(allow('one', 200)).toBe(false); expect(allow('three', 1200)).toBe(true);
  });
  test('accepts valid small JSON', async () => {
    expect(await readBoundedJson(new Request('http://localhost', {method:'POST',body:JSON.stringify({hello:'world'})}))).toEqual({hello:'world'});
  });
  test('rejects oversized JSON even without Content-Length', async () => {
    await expect(readBoundedJson(new Request('http://localhost', {method:'POST',body:JSON.stringify({text:'x'.repeat(200)})}), 50)).rejects.toHaveProperty('status', 413);
  });
  test('rejects malformed JSON', async () => {
    await expect(readBoundedJson(new Request('http://localhost', {method:'POST',body:'{broken'}))).rejects.toHaveProperty('status', 400);
  });
});
