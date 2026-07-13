// BrightPath Digital marketing site — Express app.
// Kept intentionally small: static pages plus a JSON contact API.
const express = require('express');
const fs = require('fs');
const path = require('path');
const { validateContact } = require('./contact');

function createApp({ buildDate } = {}) {
  const app = express();
  app.use(express.json());

  // Home page is rendered with a server-provided build date in the footer so
  // visitors can see when the site was last updated.
  const lastUpdated = buildDate || new Date().toISOString().slice(0, 10);
  const homePage = fs
    .readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8')
    .replace('{{lastUpdated}}', lastUpdated);
  app.get('/', (_req, res) => res.type('html').send(homePage));

  app.use(express.static(path.join(__dirname, '..', 'public'), { index: false }));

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
