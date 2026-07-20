// Contact form validation. All form fields are validated server-side;
// keep messages user-friendly and specific.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Optional attribution fields captured from the page URL. They never fail
// validation; blank or non-string values are simply dropped.
const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign'];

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
  let data = null;
  if (valid) {
    data = { name, email, message };
    for (const field of UTM_FIELDS) {
      const value = typeof body[field] === 'string' ? body[field].trim() : '';
      if (value) data[field] = value;
    }
  }

  return { valid, errors, data };
}

module.exports = { validateContact };
