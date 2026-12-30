import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-11', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('không lẫn lịch của người khác', async () => {
    const [a, b] = [await t.addUser(), await t.addUser()];
    const doctor = await t.addDoctor();
    await t.addAppointment({ patientId: b.id, doctorId: doctor.id });
    const { body } = await request(t.app.getHttpServer()).get('/appointments/mine?status=BOOKED').set('Authorization', await t.bearer(a)).expect(200);
    expect(body).toEqual([]);
  });
});
