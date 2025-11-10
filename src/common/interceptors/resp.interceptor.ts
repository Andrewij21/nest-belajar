import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import type { Response } from 'express';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

type SuccessEnvelope<T> = {
  status: 'success';
  code: number;
  data: T;
};

@Injectable()
export class RespInterceptor<T = unknown>
  implements NestInterceptor<T, SuccessEnvelope<T>>
{
  intercept(
    ctx: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<SuccessEnvelope<T>> {
    if (ctx.getType() !== 'http') {
      // non-HTTP: biarkan apa adanya (tanpa pembungkus)
      return next.handle() as unknown as Observable<SuccessEnvelope<T>>;
    }

    const res = ctx.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      map(
        (data: T): SuccessEnvelope<T> => ({
          status: 'success',
          code: res.statusCode ?? 200,
          data,
        }),
      ),
    );
  }
}
