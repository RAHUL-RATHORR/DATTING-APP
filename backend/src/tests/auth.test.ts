import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, it } from 'node:test';
import bcrypt from 'bcrypt';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'milestone2_test_secret_key_at_least_32_characters';
process.env.JWT_EXPIRES_IN = '1h';

import app from '../app';
import {
  connectDatabase,
  disconnectDatabase,
  getDatabaseStatus,
} from '../config/db';
import { validateEnv } from '../config/env';
import {
  CompanionModel,
  ConversationModel,
  MessageModel,
  UserModel,
} from '../models';

describe('Backend Foundation & Auth API', () => {
  let mongod: MongoMemoryServer;

  before(async () => {
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    process.env.MONGODB_URI = uri;

    const env = validateEnv();
    assert.equal(env.MONGODB_URI, uri);

    await connectDatabase(uri);
    await Promise.all([
      UserModel.init(),
      CompanionModel.init(),
      ConversationModel.init(),
      MessageModel.init(),
    ]);
  });

  beforeEach(async () => {
    await Promise.all([
      MessageModel.deleteMany({}),
      ConversationModel.deleteMany({}),
      CompanionModel.deleteMany({}),
      UserModel.deleteMany({}),
    ]);
  });

  after(async () => {
    await disconnectDatabase();
    if (mongod) {
      await mongod.stop();
    }
  });

  it('reports connected database status on GET /api/health', async () => {
    assert.equal(getDatabaseStatus(), 'connected');

    const res = await request(app).get('/api/health').expect(200);

    assert.equal(res.body.success, true);
    assert.equal(res.body.data.status, 'ok');
    assert.equal(res.body.data.database, 'connected');
    assert.equal(typeof res.body.data.uptimeSeconds, 'number');
  });

  it('rejects invalid MongoDB connection strings cleanly', async () => {
    await assert.rejects(
      () => connectDatabase('invalid://bad-uri'),
      /mongodb:\/\/ or mongodb\+srv:\/\//
    );
  });

  it('registers a user, hashes password with bcrypt, and never exposes passwordHash', async () => {
    const payload = {
      name: 'Aria Chen',
      email: 'Aria.Chen@Example.COM',
      password: 'Password123!',
      relationshipGoal: 'Deep Conversations',
      interests: ['Poetry', 'Stargazing'],
    };

    const res = await request(app)
      .post('/api/auth/register')
      .send(payload)
      .expect(201);

    assert.equal(res.body.success, true);
    assert.ok(res.body.data.token);
    assert.equal(res.body.data.user.email, 'aria.chen@example.com');
    assert.equal(res.body.data.user.name, 'Aria Chen');
    assert.equal(res.body.data.user.vipPlan, 'free');
    assert.equal(res.body.data.user.onboardingCompleted, false);
    assert.equal('passwordHash' in res.body.data.user, false);

    const saved = await UserModel.findById(res.body.data.user.id).select(
      '+passwordHash'
    );
    assert.ok(saved);
    assert.notEqual(saved.passwordHash, payload.password);
    assert.equal(await bcrypt.compare(payload.password, saved.passwordHash), true);
  });

  it('validates invalid email and weak password inputs on registration', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'A',
        email: 'not-an-email',
        password: '123',
      })
      .expect(400);

    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'VALIDATION_ERROR');
    assert.ok(Array.isArray(res.body.error.details));
    assert.ok(res.body.error.details.length >= 3);
  });

  it('rejects duplicate email and duplicate username registrations with 409', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Elena Vance',
        username: 'elena_v',
        email: 'elena@example.com',
        password: 'Password123!',
      })
      .expect(201);

    const dupEmailRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Elena Two',
        email: 'ELENA@example.com',
        password: 'Password123!',
      })
      .expect(409);

    assert.equal(dupEmailRes.body.success, false);
    assert.equal(dupEmailRes.body.error.code, 'EMAIL_ALREADY_EXISTS');

    const dupUsernameRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Another User',
        username: 'elena_v',
        email: 'other@example.com',
        password: 'Password123!',
      })
      .expect(409);

    assert.equal(dupUsernameRes.body.success, false);
    assert.equal(dupUsernameRes.body.error.code, 'USERNAME_ALREADY_EXISTS');
  });

  it('authenticates existing users on POST /api/auth/login and rejects bad credentials', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Noah Patel',
        email: 'noah@example.com',
        password: 'Password123!',
      })
      .expect(201);

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'noah@example.com',
        password: 'Password123!',
      })
      .expect(200);

    assert.equal(loginRes.body.success, true);
    assert.ok(loginRes.body.data.token);
    assert.equal(loginRes.body.data.user.email, 'noah@example.com');
    assert.equal('passwordHash' in loginRes.body.data.user, false);

    const wrongPassRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'noah@example.com',
        password: 'WrongPassword!',
      })
      .expect(401);

    assert.equal(wrongPassRes.body.success, false);
    assert.equal(wrongPassRes.body.error.code, 'INVALID_CREDENTIALS');
  });

  it('protects GET /api/auth/me with JWT and returns current user when authorized', async () => {
    const unauthRes = await request(app).get('/api/auth/me').expect(401);
    assert.equal(unauthRes.body.success, false);
    assert.equal(unauthRes.body.error.code, 'UNAUTHORIZED');

    const badTokenRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer invalid.jwt.token')
      .expect(401);
    assert.equal(badTokenRes.body.success, false);
    assert.equal(badTokenRes.body.error.code, 'INVALID_TOKEN');

    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Sofia Ross',
        email: 'sofia@example.com',
        password: 'Password123!',
      })
      .expect(201);

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${regRes.body.data.token}`)
      .expect(200);

    assert.equal(meRes.body.success, true);
    assert.equal(meRes.body.data.user.email, 'sofia@example.com');
    assert.equal('passwordHash' in meRes.body.data.user, false);
  });

  it('handles POST /api/auth/logout, 404 routes, and malformed JSON', async () => {
    const logoutRes = await request(app).post('/api/auth/logout').expect(200);
    assert.equal(logoutRes.body.success, true);
    assert.equal(logoutRes.body.data.loggedOut, true);

    const notFoundRes = await request(app).get('/api/unknown-route').expect(404);
    assert.equal(notFoundRes.body.success, false);
    assert.equal(notFoundRes.body.error.code, 'ROUTE_NOT_FOUND');

    const badJsonRes = await request(app)
      .post('/api/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email":')
      .expect(400);
    assert.equal(badJsonRes.body.success, false);
    assert.equal(badJsonRes.body.error.code, 'INVALID_JSON');
  });

  it('persists Companion, Conversation, and Message models with expected refs and unique indexes', async () => {
    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Liam Carter',
        email: 'liam@example.com',
        password: 'Password123!',
      })
      .expect(201);

    const companion = await CompanionModel.create({
      name: 'Lyra',
      slug: 'lyra-poet',
      avatar: 'https://example.com/lyra.jpg',
      gallery: ['https://example.com/lyra-1.jpg'],
      bio: 'A thoughtful poet who loves midnight astronomy.',
      personality: 'Thoughtful',
      interests: ['Astronomy', 'Poetry'],
      category: 'Thoughtful',
      isActive: true,
    });

    const conversation = await ConversationModel.create({
      userId: regRes.body.data.user.id,
      companionId: companion._id,
      lastMessage: 'Hello under the stars!',
      unreadCount: 1,
    });

    const message = await MessageModel.create({
      conversationId: conversation._id,
      senderType: 'companion',
      content: 'Hello under the stars!',
      messageType: 'text',
      isRead: false,
    });

    assert.equal(message.conversationId.toString(), conversation._id.toString());
    assert.equal(conversation.unreadCount, 1);

    await assert.rejects(
      () =>
        ConversationModel.create({
          userId: regRes.body.data.user.id,
          companionId: companion._id,
        }),
      (err: unknown) => (err as { code?: number })?.code === 11000
    );
  });
});
