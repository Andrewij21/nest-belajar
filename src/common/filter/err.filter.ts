import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';
import { Prisma } from '@prisma/client';

@Catch()
export class ErrFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();

    // 1) Error bawaan Nest (HttpException, termasuk validasi DTO)
    if (exception instanceof HttpException) {
      const code = exception.getStatus();
      const payload = exception.getResponse(); // string | object

      const error =
        typeof payload === 'string'
          ? payload
          : ((payload as Record<string, unknown>)?.message ?? payload);

      res.status(code).json({ status: 'error', code, error });
      return;
    }

    // 2) Error Prisma yang dikenali (mapping kode → HTTP)
    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      let code = HttpStatus.BAD_REQUEST;
      let error: unknown = exception.message;

      switch (exception.code) {
        case 'P2002': // unique constraint
          code = HttpStatus.CONFLICT;
          error = 'Unique constraint violation';
          break;
        case 'P2003': // foreign key constraint
          code = HttpStatus.CONFLICT;
          error = 'Foreign key constraint violation';
          break;
        case 'P2025': // record not found
          code = HttpStatus.NOT_FOUND;
          error = 'Record not found';
          break;
        default:
          code = HttpStatus.BAD_REQUEST;
          error = `Prisma error: ${exception.code}`;
      }

      res.status(code).json({ status: 'error', code, error });
      return;
    }

    // 3) Fallback unknown error
    res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ status: 'error', code: 500, error: 'Internal server error' });
  }
}
