// Contact form validation. All form fields are validated server-side;
// keep messages user-friendly and specific.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Phone is optional. When present it may contain only digits, spaces, dashes,
// and parentheses, and must hold between 7 and 15 digits.
const PHONE_ALLOWED_RE = /^[\d\s()-]+$/;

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
    const digits = phone.replace(/\D/g, '');
    if (!PHONE_ALLOWED_RE.test(phone) || digits.length < 7 || digits.length > 15) {
      errors.phone = 'Enter a valid phone number with 7 to 15 digits, using only digits, spaces, dashes, and parentheses.';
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
