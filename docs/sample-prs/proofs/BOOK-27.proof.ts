import request from 'supertest';
import { createTestApp, PASSWORD, type TestApp } from './support/fixtures.js';

describe('BOOK-27', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('mật khẩu cũ hết dùng được, không ảnh hưởng người khác, chưa đăng nhập thì không đổi được', async () => {
    const [a, b] = [await t.addUser(), await t.addUser()]; const [ta, tb] = [await t.bearer(a), await t.bearer(b)]; const http = request(t.app.getHttpServer());
    await http.post('/auth/change-password').send({ currentPassword: PASSWORD, newPassword: 'mat-khau-moi' }).expect(401);
    await http.post('/auth/change-password').set('Authorization', ta).send({ currentPassword: PASSWORD, newPassword: 'mat-khau-moi' }).expect(204);
    await http.post('/auth/login').send({ email: a.email, password: PASSWORD }).expect(401);
    await http.get('/users/me').set('Authorization', tb).expect(200);
  });
});
