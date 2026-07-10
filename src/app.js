// BrightPath Digital marketing site — Express app.
// Kept intentionally small: static pages plus a JSON contact API.
const express = require('express');
const path = require('path');
const { validateContact } = require('./contact');

function createApp() {
  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  // Contact form submissions land here; in production this would enqueue to a CRM.
  const submissions = [];
  app.post('/api/contact', (req, res) => {
    const { valid, errors, data } = validateContact(req.body || {});
    if (!valid) {
      return res.status(400).json({ ok: false, errors });
    }
    submissions.push({ ...data, receivedAt: new Date().toISOString() });
    return res.status(201).json({ ok: true });
  });

  // Exposed for tests only.
  app.locals.submissions = submissions;

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  return app;
}

module.exports = { createApp };
