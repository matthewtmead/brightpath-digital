// Contact form validation. All form fields are validated server-side;
// keep messages user-friendly and specific.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Phone is optional: allow digits, spaces, dashes, and parentheses only.
const PHONE_CHARS_RE = /^[\d\s()-]+$/;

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

  // Phone is optional; only validate the format when a value is supplied.
  if (phone) {
    const digitCount = (phone.match(/\d/g) || []).length;
    if (!PHONE_CHARS_RE.test(phone) || digitCount < 7 || digitCount > 15) {
      errors.phone = 'Enter a valid phone number, or leave it blank.';
    }
  }

  const valid = Object.keys(errors).length === 0;
  const data = valid ? { name, email, message } : null;
  if (data && phone) data.phone = phone;
  return {
    valid,
    errors,
    data,
  };
}

module.exports = { validateContact };
