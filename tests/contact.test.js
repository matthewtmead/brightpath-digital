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

  test('phone is optional — omitted from data when not provided', () => {
    const result = validateContact(good);
    expect(result.valid).toBe(true);
    expect(result.data).not.toHaveProperty('phone');
  });

  test('accepts a valid phone and includes it in data', () => {
    const result = validateContact({ ...good, phone: '(555) 123-4567' });
    expect(result.valid).toBe(true);
    expect(result.data.phone).toBe('(555) 123-4567');
  });

  test('accepts phone with 7 to 15 digits', () => {
    expect(validateContact({ ...good, phone: '1234567' }).valid).toBe(true);
    expect(validateContact({ ...good, phone: '123456789012345' }).valid).toBe(true);
  });

  test('rejects phone with too few or too many digits', () => {
    const few = validateContact({ ...good, phone: '123456' });
    expect(few.valid).toBe(false);
    expect(few.errors.phone).toMatch(/phone/i);
    expect(validateContact({ ...good, phone: '1234567890123456' }).valid).toBe(false);
  });

  test('rejects phone containing disallowed characters', () => {
    const result = validateContact({ ...good, phone: '555-CALL-NOW' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/phone/i);
  });

  test('trims whitespace from phone', () => {
    const result = validateContact({ ...good, phone: '  555 123 4567  ' });
    expect(result.valid).toBe(true);
    expect(result.data.phone).toBe('555 123 4567');
  });
});
