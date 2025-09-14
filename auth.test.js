const request = require('supertest');
const express = require('express');
const authRoutes = require('../routes/auth');

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

describe('Auth routes', () => {
  it('register should return 400 for invalid body', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'bad' });
    expect(res.statusCode).toBe(400);
  });
});
