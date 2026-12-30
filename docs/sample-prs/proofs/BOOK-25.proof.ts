import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-25', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('chưa tới sinh nhật 6 tuổi vẫn miễn phí, đúng sinh nhật thì tính phí', async () => {
    const doctor = await t.addDoctor({ fee: 200_000 });
    const fee = async (birthDate: string) =>
      (
        await request(t.app.getHttpServer())
          .get(`/doctors/${doctor.id}/fee`)
          .set('Authorization', await t.bearer(await t.addUser({ birthDate })))
      ).body.fee;
    expect(await fee('2021-06-01')).toBe(0);
    expect(await fee('2021-01-19')).toBe(0);
    expect(await fee('2021-01-18')).toBe(200_000);
  });
});
