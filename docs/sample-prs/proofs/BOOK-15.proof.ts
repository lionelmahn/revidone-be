import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-15', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('gõ không dấu vẫn tìm được', async () => {
    await t.addDoctor({ fullName: 'Đỗ Minh', specialty: 'Nội tổng quát' });
    for (const q of ['noi', 'do minh']) {
      const { body } = await request(t.app.getHttpServer())
        .get('/doctors')
        .query({ q })
        .expect(200);
      expect(body).toHaveLength(1);
    }
  });
});
