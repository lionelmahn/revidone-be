import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { RedisService } from '../redis/redis.service.js';
import { HealthService } from './health.service.js';

describe('HealthService', () => {
  const prisma = { $queryRaw: vi.fn() };
  const redis = { ping: vi.fn() };
  let service: HealthService;

  beforeEach(async () => {
    prisma.$queryRaw.mockResolvedValue([]);
    redis.ping.mockResolvedValue('PONG');

    const module = await Test.createTestingModule({
      providers: [
        HealthService,
        { provide: PrismaService, useValue: prisma },
        { provide: RedisService, useValue: redis },
      ],
    }).compile();

    service = module.get(HealthService);
  });

  it('báo up khi mọi kết nối hoạt động', async () => {
    expect(await service.check()).toEqual({
      api: 'up',
      database: 'up',
      redis: 'up',
    });
  });

  it('báo database down khi database lỗi', async () => {
    prisma.$queryRaw.mockRejectedValue(new Error('mất kết nối'));

    expect(await service.check()).toEqual({
      api: 'up',
      database: 'down',
      redis: 'up',
    });
  });
});
