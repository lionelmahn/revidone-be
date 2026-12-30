import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-28', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('ca 60 phút không được chờm sang lịch đã có phía sau', async () => {
    const doctor = await t.addDoctor();
    const auth = await t.bearer(await t.addUser());
    const http = request(t.app.getHttpServer());
    await http
      .post('/appointments')
      .set('Authorization', auth)
      .send({ doctorId: doctor.id, startAt: '2027-01-19T09:30:00+07:00' })
      .expect(201);
    await http
      .post('/appointments')
      .set('Authorization', auth)
      .send({
        doctorId: doctor.id,
        startAt: '2027-01-19T09:00:00+07:00',
        durationMinutes: 60,
      })
      .expect(409);
  });
});
