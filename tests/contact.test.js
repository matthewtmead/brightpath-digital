const { validateContact } = require('../src/contact');

describe('validateContact', () => {
  const good = { name: 'Ada Lovelace', email: 'ada@example.com', message: 'Hello there' };

  test('accepts a complete submission', () => {
    const result = validateContact(good);
    expect(result.valid).toBe(true);
    expect(result.data).toEqual(good);
  });

  test('requires name, email, and message', () => {
    const result = validateContact({});
    expect(result.valid).toBe(false);
    expect(Object.keys(result.errors).sort()).toEqual(['email', 'message', 'name']);
  });

  test('rejects malformed email', () => {
    const result = validateContact({ ...good, email: 'not-an-email' });
    expect(result.valid).toBe(false);
    expect(result.errors.email).toMatch(/valid email/i);
  });

  test('trims whitespace from fields', () => {
    const result = validateContact({ name: '  Ada  ', email: ' ada@example.com ', message: ' hi ' });
    expect(result.valid).toBe(true);
    expect(result.data.name).toBe('Ada');
  });

  test('rejects oversized message', () => {
    const result = validateContact({ ...good, message: 'x'.repeat(2001) });
    expect(result.valid).toBe(false);
  });

  test('captures utm params when present', () => {
    const result = validateContact({
      ...good,
      utm_source: 'newsletter',
      utm_medium: 'email',
      utm_campaign: 'spring-launch',
    });
    expect(result.valid).toBe(true);
    expect(result.data.utm).toEqual({
      utm_source: 'newsletter',
      utm_medium: 'email',
      utm_campaign: 'spring-launch',
    });
  });

  test('includes only the utm params that are present', () => {
    const result = validateContact({ ...good, utm_source: ' twitter ' });
    expect(result.valid).toBe(true);
    expect(result.data.utm).toEqual({ utm_source: 'twitter' });
  });

  test('omits utm entirely when no params are present', () => {
    const result = validateContact(good);
    expect(result.valid).toBe(true);
    expect(result.data).not.toHaveProperty('utm');
  });
});
