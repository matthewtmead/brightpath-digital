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

  test('phone is optional — omitting it is valid and adds no phone key', () => {
    const result = validateContact(good);
    expect(result.valid).toBe(true);
    expect(result.data).not.toHaveProperty('phone');
  });

  test('accepts a well-formatted phone number and includes it in data', () => {
    const result = validateContact({ ...good, phone: '(415) 555-2671' });
    expect(result.valid).toBe(true);
    expect(result.data.phone).toBe('(415) 555-2671');
  });

  test('accepts phone numbers at the 7 and 15 digit bounds', () => {
    expect(validateContact({ ...good, phone: '123-4567' }).valid).toBe(true);
    expect(validateContact({ ...good, phone: '123456789012345' }).valid).toBe(true);
  });

  test('rejects a phone number with too few digits', () => {
    const result = validateContact({ ...good, phone: '12345' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/phone/i);
  });

  test('rejects a phone number with too many digits', () => {
    const result = validateContact({ ...good, phone: '1234567890123456' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/phone/i);
  });

  test('rejects a phone number with disallowed characters', () => {
    const result = validateContact({ ...good, phone: '555-CALL-NOW' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toMatch(/phone/i);
  });
});
