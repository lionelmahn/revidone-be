import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private readonly client: Redis;

  constructor(config: ConfigService) {
    this.client = new Redis(config.getOrThrow<string>('REDIS_URL'), {
      maxRetriesPerRequest: 1,
    });
    this.client.on('error', (error) => {
      this.logger.error(`Không kết nối được Redis: ${error.message}`);
    });
  }

  async ping(): Promise<string> {
    return this.client.ping();
  }

  onModuleDestroy() {
    this.client.disconnect();
  }
}
