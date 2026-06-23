import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    
    const status = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const errorResponse = exception instanceof HttpException
      ? exception.getResponse()
      : { message: 'Internal server error' };

    // Basic PII obfuscation in logs (mask email, tokens)
    const logData = {
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      status,
      body: this.obfuscatePII(request.body),
      error: errorResponse,
    };

    console.error(JSON.stringify(logData));

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: typeof errorResponse === 'object' && 'message' in (errorResponse as any) 
        ? (errorResponse as any).message 
        : errorResponse
    });
  }

  private obfuscatePII(data: any): any {
    if (!data) return data;
    const result = { ...data };
    
    if (result.email) {
      result.email = result.email.replace(/(.{1}).+(@.+)/, '$1****$2');
    }
    if (result.password) {
      result.password = '***OBUFSCATED***';
    }
    if (result.token) {
      result.token = '***OBUFSCATED***';
    }
    return result;
  }
}
