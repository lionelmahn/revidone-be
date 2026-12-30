import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-17', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('dòng sai không được tính là đã thêm', async () => {
    const csv =
      'Họ tên,Chuyên khoa,Phí khám\nLê Thu Hà,Nhi khoa,150000\nPhạm Minh,Nội,hai trăm';
    const { body } = await request(t.app.getHttpServer())
      .post('/doctors/import')
      .set('Authorization', await t.bearer(await t.addUser({ role: 'ADMIN' })))
      .send({ csv });
    expect(await t.doctors.findAll()).toHaveLength(1);
    expect(body.imported).toBe(1);
  });
});
