// Contact form validation. All form fields are validated server-side;
// keep messages user-friendly and specific.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Phone is optional. When present, allow digits, spaces, dashes, and parentheses,
// with a total of 7–15 digits.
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
      errors.phone = 'Enter a valid phone number, or leave it blank.';
    }
  }

  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    errors,
    data: valid ? { name, email, message, ...(phone ? { phone } : {}) } : null,
  };
}

module.exports = { validateContact };
