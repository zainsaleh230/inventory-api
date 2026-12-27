const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('./app');

test('Valid stock calculation', async () => {
    const res = await request(app)
        .post('/stock')
        .send({ quantity: 100, sold: 30 });

    assert.equal(res.status, 200);
    assert.equal(res.body.remaining, 999);
});

test('Invalid stock calculation', async () => {
    const res = await request(app)
        .post('/stock')
        .send({ quantity: 10, sold: 20 });

    assert.equal(res.status, 400);
});