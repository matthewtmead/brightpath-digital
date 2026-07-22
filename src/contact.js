// Contact form validation. All form fields are validated server-side;
// keep messages user-friendly and specific.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// UTM attribution params travel alongside the form fields. They are optional
// metadata (never required), so we sanitize but do not reject on them.
const UTM_FIELDS = {
  utm_source: 'source',
  utm_medium: 'medium',
  utm_campaign: 'campaign',
};

function pickUtm(body) {
  const utm = {};
  for (const [param, key] of Object.entries(UTM_FIELDS)) {
    const value = typeof body[param] === 'string' ? body[param].trim() : '';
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

  const utm = pickUtm(body);
  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    errors,
    data: valid
      ? { name, email, message, ...(Object.keys(utm).length ? { utm } : {}) }
      : null,
  };
}

module.exports = { validateContact };
