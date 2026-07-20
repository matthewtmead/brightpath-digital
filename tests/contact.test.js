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

  test('accepts a valid phone and includes it in data', () => {
    const result = validateContact({ ...good, phone: '(415) 555-0132' });
    expect(result.valid).toBe(true);
    expect(result.data.phone).toBe('(415) 555-0132');
  });

  test('treats phone as optional and omits it from data when absent', () => {
    const result = validateContact(good);
    expect(result.valid).toBe(true);
    expect(result.data).not.toHaveProperty('phone');
  });

  test('trims whitespace from phone', () => {
    const result = validateContact({ ...good, phone: '  415-555-0132  ' });
    expect(result.valid).toBe(true);
    expect(result.data.phone).toBe('415-555-0132');
  });

  test('rejects a phone with disallowed characters', () => {
    const result = validateContact({ ...good, phone: '415-555-ABCD' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/valid phone/i);
  });

  test('rejects a phone with too few digits', () => {
    const result = validateContact({ ...good, phone: '123456' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/valid phone/i);
  });

  test('rejects a phone with too many digits', () => {
    const result = validateContact({ ...good, phone: '1234567890123456' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/valid phone/i);
  });
});
