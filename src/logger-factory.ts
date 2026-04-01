import { Injectable, Inject } from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import * as winston from 'winston';
import { ILogger } from './interfaces/logger.interface';

@Injectable()
export class LoggerFactory {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER)
    private readonly logger: winston.Logger,
  ) {}

  createLogger(context?: string): ILogger {
    return new LoggerAdapter(this.logger, context);
  }
}

class LoggerAdapter implements ILogger {
  constructor(
    private readonly logger: winston.Logger,
    private readonly context?: string,
  ) {}

  info(message: string, context?: string): void {
    const finalContext = context || this.context;
    this.logger.info(message, { context: finalContext });
  }

  warn(message: string, context?: string): void {
    const finalContext = context || this.context;
    this.logger.warn(message, { context: finalContext });
  }

  error(message: string, trace?: string, context?: string): void {
    const finalContext = context || this.context;
    this.logger.error(message, { context: finalContext, stack: trace });
  }

  debug(message: string, context?: string): void {
    const finalContext = context || this.context;
    this.logger.debug(message, { context: finalContext });
  }

  verbose(message: string, context?: string): void {
    const finalContext = context || this.context;
    this.logger.verbose(message, { context: finalContext });
  }
}
