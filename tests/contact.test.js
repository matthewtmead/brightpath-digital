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

  test('includes UTM params when provided', () => {
    const result = validateContact({
      ...good,
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'spring_launch',
    });
    expect(result.valid).toBe(true);
    expect(result.data).toEqual({
      ...good,
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'spring_launch',
    });
  });

  test('trims and drops blank UTM params', () => {
    const result = validateContact({ ...good, utm_source: '  news  ', utm_medium: '   ' });
    expect(result.valid).toBe(true);
    expect(result.data.utm_source).toBe('news');
    expect(result.data).not.toHaveProperty('utm_medium');
    expect(result.data).not.toHaveProperty('utm_campaign');
  });

  test('ignores non-string UTM values', () => {
    const result = validateContact({ ...good, utm_source: { evil: true }, utm_campaign: 42 });
    expect(result.valid).toBe(true);
    expect(result.data).toEqual(good);
  });
});
