import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-19', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('chỉ nhận đúng 10 chữ số', async () => {
    const auth = await t.bearer(await t.addUser());
    for (const phone of ['091234567', '09123456789'])
      await request(t.app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', auth)
        .send({ phone })
        .expect(400);
  });
});
