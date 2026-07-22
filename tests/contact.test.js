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

  test('phone is optional — omitting it stays valid with no phone in data', () => {
    const result = validateContact(good);
    expect(result.valid).toBe(true);
    expect(result.data).not.toHaveProperty('phone');
  });

  test('accepts a well-formatted phone and includes it in data', () => {
    const result = validateContact({ ...good, phone: '(555) 123-4567' });
    expect(result.valid).toBe(true);
    expect(result.data.phone).toBe('(555) 123-4567');
  });

  test('trims whitespace from the phone', () => {
    const result = validateContact({ ...good, phone: '  555 123 4567  ' });
    expect(result.valid).toBe(true);
    expect(result.data.phone).toBe('555 123 4567');
  });

  test('rejects a phone with disallowed characters', () => {
    const result = validateContact({ ...good, phone: '555-123-4567 ext.9' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/phone number/i);
  });

  test('rejects a phone with too few digits', () => {
    const result = validateContact({ ...good, phone: '123456' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/7 to 15 digits/i);
  });

  test('rejects a phone with too many digits', () => {
    const result = validateContact({ ...good, phone: '1234567890123456' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/7 to 15 digits/i);
  });
});
