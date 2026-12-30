import request from 'supertest';
import { createTestApp, PASSWORD, type TestApp } from './support/fixtures.js';

describe('BOOK-12', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('khóa ngay sau 5 lần sai', async () => {
    const user = await t.addUser();
    const login = (password: string) =>
      request(t.app.getHttpServer())
        .post('/auth/login')
        .send({ email: user.email, password });
    for (let i = 0; i < 5; i++) await login('sai-mat-khau').expect(401);
    await login(PASSWORD).expect(401);
  });
});
