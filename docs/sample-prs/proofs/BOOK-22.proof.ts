import { formatVietnamTime } from '../src/common/vietnam-time.js';

it('BOOK-22 kết quả giống hệt đoạn cũ', () => {
  for (const iso of ['2027-01-18T17:00:00Z', '2027-12-31T16:59:00Z', '2027-06-01T00:00:00Z']) {
    const d = new Date(iso);
    const cu = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short' }).format(d);
    expect(formatVietnamTime(d)).toBe(cu);
  }
});
