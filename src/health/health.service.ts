import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RedisService } from '../redis/redis.service.js';

export type ServiceStatus = 'up' | 'down';

@Injectable()
export class HealthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async check() {
    const [database, redis] = await Promise.all([
      this.getStatus(() => this.prisma.$queryRaw`SELECT 1`),
      this.getStatus(() => this.redis.ping()),
    ]);

    return { api: 'up' as ServiceStatus, database, redis };
  }

  private async getStatus(
    callback: () => Promise<unknown>,
  ): Promise<ServiceStatus> {
    try {
      await callback();
      return 'up';
    } catch {
      return 'down';
    }
  }
}
