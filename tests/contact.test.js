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

  test('passes UTM params through to data when present', () => {
    const result = validateContact({
      ...good,
      utm_source: '  google ',
      utm_medium: 'cpc',
      utm_campaign: 'spring_sale',
    });
    expect(result.valid).toBe(true);
    expect(result.data.utm).toEqual({ source: 'google', medium: 'cpc', campaign: 'spring_sale' });
  });

  test('omits UTM entirely when no params are provided', () => {
    const result = validateContact(good);
    expect(result.valid).toBe(true);
    expect(result.data).not.toHaveProperty('utm');
  });

  test('keeps only the UTM params that have values', () => {
    const result = validateContact({ ...good, utm_source: 'newsletter', utm_medium: '   ' });
    expect(result.valid).toBe(true);
    expect(result.data.utm).toEqual({ source: 'newsletter' });
  });
});
