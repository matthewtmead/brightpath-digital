// BrightPath Digital marketing site — Express app.
// Kept intentionally small: static pages plus a JSON contact API.
const express = require('express');
const fs = require('fs');
const path = require('path');
const { validateContact } = require('./contact');
const { getBuildDate } = require('./buildInfo');

function createApp() {
  const app = express();
  app.use(express.json());

  // Serve the home page with the build date rendered into the footer.
  // Registered before the static handler so it wins for '/'.
  const indexHtml = fs.readFileSync(
    path.join(__dirname, '..', 'public', 'index.html'),
    'utf8'
  );
  app.get('/', (_req, res) => {
    res.type('html').send(indexHtml.replace('{{BUILD_DATE}}', getBuildDate()));
  });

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
