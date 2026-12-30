import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-23', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('mã đã dùng thì không dùng lại được', async () => {
    const user = await t.addUser();
    const http = request(t.app.getHttpServer());
    await http
      .post('/auth/forgot-password')
      .send({ email: user.email })
      .expect(204);
    const code = t.mailer.sent[0].body.split(': ')[1];
    await http
      .post('/auth/reset-password')
      .send({ code, password: 'mat-khau-moi' })
      .expect(204);
    await http
      .post('/auth/reset-password')
      .send({ code, password: 'ke-gian-doi-lai' })
      .expect(400);
  });
});
