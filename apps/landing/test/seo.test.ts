import { afterEach, describe, expect, it } from 'vitest';
import { getSiteUrl } from '../src/lib/seo';

const original = process.env.NEXT_PUBLIC_SITE_URL;

afterEach(() => {
  if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = original;
});

describe('getSiteUrl', () => {
  it('uses NEXT_PUBLIC_SITE_URL when it is set', () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://ferry.example';
    expect(getSiteUrl().origin).toBe('https://ferry.example');
  });

  it('falls back to localhost when no public origin is configured', () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(getSiteUrl().origin).toBe('http://localhost:3000');
  });
});
