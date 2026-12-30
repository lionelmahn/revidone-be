import request from 'supertest';
import { createTestApp, type TestApp } from './support/fixtures.js';

describe('BOOK-18', () => {
  let t: TestApp;
  beforeEach(async () => {
    t = await createTestApp();
  });
  afterEach(() => t.app.close());

  it('người ngoài không tự phong làm Admin', async () => {
    await request(t.app.getHttpServer())
      .post('/auth/register')
      .send({
        email: 'x@book.test',
        password: 'matkhau-moi',
        fullName: 'X',
        role: 'ADMIN',
      });
    expect((await t.users.findByEmail('x@book.test'))?.role ?? 'PATIENT').toBe(
      'PATIENT',
    );
  });
});
