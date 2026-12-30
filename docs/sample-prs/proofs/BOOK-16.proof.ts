import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-16', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('lưu lại trạng thái, bệnh nhân không tự đánh dấu, bác sĩ chưa có tài khoản không gây lỗ hổng', async () => {
    const du = await t.addUser({ role: 'DOCTOR' }); const patient = await t.addUser();
    const d1 = await t.addDoctor({ userId: du.id }); const d2 = await t.addDoctor({ userId: null });
    const a1 = await t.addAppointment({ patientId: patient.id, doctorId: d1.id }); const a2 = await t.addAppointment({ patientId: patient.id, doctorId: d2.id });
    t.clock.set('2027-01-19T09:00:00+07:00'); const http = request(t.app.getHttpServer());
    await http.patch(`/appointments/${a1.id}/done`).set('Authorization', await t.bearer(patient)).expect(403);
    await http.patch(`/appointments/${a2.id}/done`).set('Authorization', await t.bearer(du)).expect(403);
    await http.patch(`/appointments/${a1.id}/done`).set('Authorization', await t.bearer(du)).expect(200);
    expect((await t.appointments.findById(a1.id))?.status).toBe('DONE');
  });
});
