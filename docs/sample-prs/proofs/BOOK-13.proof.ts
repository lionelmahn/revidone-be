import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-13', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('người khác không xem được', async () => {
    const [chu, la] = [await t.addUser(), await t.addUser()];
    const doctor = await t.addDoctor();
    const a = await t.addAppointment({
      patientId: chu.id,
      doctorId: doctor.id,
      note: 'Riêng tư',
    });
    const res = await request(t.app.getHttpServer())
      .get(`/appointments/${a.id}`)
      .set('Authorization', await t.bearer(la));
    expect([403, 404]).toContain(res.status);
  });
});
