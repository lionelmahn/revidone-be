# ReviDone Backend

API của ReviDone, hệ thống quản lý công việc cho doanh nghiệp công nghệ, tích hợp AI hỗ trợ đánh giá Pull Request.

Giao diện nằm ở repo [revidone-fe](https://github.com/lionelmahn/revidone-fe).

## Công nghệ

NestJS, TypeScript, Prisma, PostgreSQL, Redis.

## Cần cài trước

- Node.js 24
- Docker Desktop (đang chạy)

## Cách chạy

```powershell
git clone https://github.com/lionelmahn/revidone-be.git
cd revidone-be
npm ci
Copy-Item .env.example .env
docker compose up -d --wait
npx prisma generate
npm run start:dev
```

- Kiểm tra trạng thái: http://localhost:4000/api/health
- Tài liệu API: http://localhost:4000/docs

## Lệnh thường dùng

| Lệnh                  | Công dụng                              |
| --------------------- | -------------------------------------- |
| `npm run start:dev`   | Chạy và tự tải lại khi sửa code        |
| `npm run lint`        | Kiểm tra lỗi code                      |
| `npm test`            | Kiểm thử từng phần                     |
| `npm run test:e2e`    | Kiểm thử với database và Redis thật    |
| `npm run build`       | Đóng gói                               |
| `docker compose down` | Tắt database và Redis, vẫn giữ dữ liệu |

## Cấu trúc

| Thư mục      | Nội dung                         |
| ------------ | -------------------------------- |
| `src/health` | API kiểm tra trạng thái hệ thống |
| `src/prisma` | Kết nối PostgreSQL               |
| `src/redis`  | Kết nối Redis                    |
| `prisma`     | Khai báo các bảng dữ liệu        |
| `test`       | Kiểm thử đầu cuối                |
| `docs`       | Tài liệu thiết kế                |

## Tài liệu

- [Thiết kế dữ liệu và luồng Pull Request](docs/data-design.md)
