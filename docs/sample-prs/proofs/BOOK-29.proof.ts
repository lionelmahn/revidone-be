import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-29', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('không trả về mật khẩu đã băm', async () => {
    const admin = await t.addUser({ role: 'ADMIN' });
    const { body } = await request(t.app.getHttpServer())
      .get('/users')
      .set('Authorization', await t.bearer(admin))
      .expect(200);
    expect(JSON.stringify(body)).not.toContain('passwordHash');
  });
});
