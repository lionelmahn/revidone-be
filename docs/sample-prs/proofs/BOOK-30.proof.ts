import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-30', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('đã qua giờ nhưng không đến khám thì không được đánh giá', async () => {
    const patient = await t.addUser();
    const doctor = await t.addDoctor();
    const a = await t.addAppointment({
      patientId: patient.id,
      doctorId: doctor.id,
      status: 'BOOKED',
      startAt: new Date('2027-01-15T09:00:00+07:00'),
    });
    await request(t.app.getHttpServer())
      .post(`/appointments/${a.id}/rating`)
      .set('Authorization', await t.bearer(patient))
      .send({ score: 1 })
      .expect(400);
  });
});
