import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Request } from 'express';
import { finalize, Observable } from 'rxjs';

@Injectable()
export class LoggingInterceptor<T> implements NestInterceptor<T> {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<T> {
    const request = context.switchToHttp().getRequest<Request>();
    const start = performance.now();

    return next.handle().pipe(
      finalize(() => {
        const duration = Math.round(performance.now() - start);
        this.logger.log(`${request.method} ${request.path} ${duration}ms`);
      }),
    );
  }
}
