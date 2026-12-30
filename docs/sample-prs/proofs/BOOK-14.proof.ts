import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-14', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('có cả lượt cuối 16:30 - 17:00', async () => {
    const doctor = await t.addDoctor();
    const { body } = await request(t.app.getHttpServer())
      .get(`/doctors/${doctor.id}/free-slots?date=2027-01-19`)
      .expect(200);
    expect(body).toHaveLength(18);
    expect(body.at(-1)).toBe('2027-01-19T09:30:00.000Z');
  });
});
