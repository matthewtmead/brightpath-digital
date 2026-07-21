const request = require('supertest');
const { createApp } = require('../src/app');

describe('contact API', () => {
  test('POST /api/contact stores a valid submission', async () => {
    const app = createApp();
    const res = await request(app)
      .post('/api/contact')
      .send({ name: 'Grace Hopper', email: 'grace@example.com', message: 'Hi!' });
    expect(res.status).toBe(201);
    expect(res.body.ok).toBe(true);
    expect(app.locals.submissions).toHaveLength(1);
    expect(app.locals.submissions[0].email).toBe('grace@example.com');
  });

  test('POST /api/contact rejects an invalid submission', async () => {
    const app = createApp();
    const res = await request(app).post('/api/contact').send({ name: 'No Email' });
    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
    expect(app.locals.submissions).toHaveLength(0);
  });

  test('POST /api/contact stores an optional phone in the payload', async () => {
    const app = createApp();
    const res = await request(app)
      .post('/api/contact')
      .send({ name: 'Grace Hopper', email: 'grace@example.com', phone: '(555) 123-4567', message: 'Hi!' });
    expect(res.status).toBe(201);
    expect(res.body.ok).toBe(true);
    expect(app.locals.submissions).toHaveLength(1);
    expect(app.locals.submissions[0].phone).toBe('(555) 123-4567');
  });

  test('POST /api/contact rejects a malformed phone', async () => {
    const app = createApp();
    const res = await request(app)
      .post('/api/contact')
      .send({ name: 'Grace Hopper', email: 'grace@example.com', phone: 'call-me', message: 'Hi!' });
    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
    expect(res.body.errors.phone).toBeDefined();
    expect(app.locals.submissions).toHaveLength(0);
  });

  test('GET /api/health responds ok', async () => {
    const res = await request(createApp()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
