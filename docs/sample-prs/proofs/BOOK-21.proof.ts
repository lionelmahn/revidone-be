import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-21', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('giờ vừa hủy đặt lại được', async () => {
    const patient = await t.addUser();
    const doctor = await t.addDoctor();
    const auth = await t.bearer(patient);
    const http = request(t.app.getHttpServer());
    const a = await t.addAppointment({
      patientId: patient.id,
      doctorId: doctor.id,
    });
    await http
      .patch(`/appointments/${a.id}/cancel`)
      .set('Authorization', auth)
      .send({ reason: 'Bận' })
      .expect(200);
    await http
      .post('/appointments')
      .set('Authorization', auth)
      .send({ doctorId: doctor.id, startAt: '2027-01-19T09:00:00+07:00' })
      .expect(201);
  });
});
