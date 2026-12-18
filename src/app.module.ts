import { Module } from '@nestjs/common';
import { EnvModule } from './config/env.module.js';
import { HealthModule } from './health/health.module.js';

@Module({
  imports: [EnvModule, HealthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
