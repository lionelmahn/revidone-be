import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-20', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('lượt khám sáng sớm tính đúng ngày theo giờ Việt Nam', async () => {
    const patient = await t.addUser();
    const doctor = await t.addDoctor();
    await t.addAppointment({
      patientId: patient.id,
      doctorId: doctor.id,
      startAt: new Date('2027-01-19T06:30:00+07:00'),
    });
    const { body } = await request(t.app.getHttpServer())
      .get('/stats/appointments-by-day')
      .set('Authorization', await t.bearer(await t.addUser({ role: 'ADMIN' })))
      .expect(200);
    expect(body).toEqual([{ date: '2027-01-19', total: 1 }]);
  });
});
