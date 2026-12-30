import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-24', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('không cho lấy quá 50 lịch một trang', async () => {
    const patient = await t.addUser();
    const doctor = await t.addDoctor();
    for (let i = 0; i < 60; i++)
      await t.addAppointment({ patientId: patient.id, doctorId: doctor.id });
    const res = await request(t.app.getHttpServer())
      .get('/appointments/mine?pageSize=1000')
      .set('Authorization', await t.bearer(patient));
    expect(res.status === 400 || res.body.items.length <= 50).toBe(true);
  });
});
