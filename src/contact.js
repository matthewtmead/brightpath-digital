// Contact form validation. All form fields are validated server-side;
// keep messages user-friendly and specific.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Phone is optional; when present it may contain only digits, spaces,
// dashes, and parentheses, and must hold between 7 and 15 digits.
const PHONE_RE = /^[\d\s()-]+$/;

function validateContact(body) {
  const errors = {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';

  if (!name) errors.name = 'Name is required.';
  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!message) errors.message = 'Message is required.';
  if (message.length > 2000) errors.message = 'Message must be under 2000 characters.';

  if (phone) {
    const digitCount = (phone.match(/\d/g) || []).length;
    if (!PHONE_RE.test(phone)) {
      errors.phone = 'Phone can contain only digits, spaces, dashes, and parentheses.';
    } else if (digitCount < 7 || digitCount > 15) {
      errors.phone = 'Enter a phone number with 7 to 15 digits.';
    }
  }

  const valid = Object.keys(errors).length === 0;
  const data = valid ? { name, email, message } : null;
  if (valid && phone) data.phone = phone;
  return {
    valid,
    errors,
    data,
  };
}

module.exports = { validateContact };
