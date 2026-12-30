import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-26', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('gửi email lỗi thì lịch đã lưu vẫn báo thành công', async () => {
    t.mailer.send = async () => {
      throw new Error('Dịch vụ email không phản hồi');
    };
    const patient = await t.addUser();
    const doctor = await t.addDoctor();
    const res = await request(t.app.getHttpServer())
      .post('/appointments')
      .set('Authorization', await t.bearer(patient))
      .send({ doctorId: doctor.id, startAt: '2027-01-19T09:00:00+07:00' });
    expect(await t.appointments.findByPatient(patient.id)).toHaveLength(1);
    expect(res.status).toBe(201);
  });
});
