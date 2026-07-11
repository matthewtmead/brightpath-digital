// Contact form validation. All form fields are validated server-side;
// keep messages user-friendly and specific.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];

// Optional attribution captured from the page URL. Never required; each present
// value is trimmed and only included when non-empty.
function collectUtm(body) {
  const utm = {};
  for (const key of UTM_KEYS) {
    const value = typeof body[key] === 'string' ? body[key].trim() : '';
    if (value) utm[key] = value;
  }
  return utm;
}

function validateContact(body) {
  const errors = {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name) errors.name = 'Name is required.';
  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!message) errors.message = 'Message is required.';
  if (message.length > 2000) errors.message = 'Message must be under 2000 characters.';

  const valid = Object.keys(errors).length === 0;
  if (!valid) {
    return { valid, errors, data: null };
  }

  const data = { name, email, message };
  const utm = collectUtm(body);
  if (Object.keys(utm).length > 0) data.utm = utm;

  return { valid, errors, data };
}

module.exports = { validateContact };
