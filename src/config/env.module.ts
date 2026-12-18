import { Global, Module } from '@nestjs/common';
import { EnvService } from './env.service.js';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './env.schema.js';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: envSchema,
      cache: true,
    }),
  ],
  controllers: [],
  providers: [EnvService],
  exports: [EnvService],
})
export class EnvModule {}
