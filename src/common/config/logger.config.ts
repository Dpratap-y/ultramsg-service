import { ConsoleLogger, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class CustomLogger extends ConsoleLogger {
  constructor(private readonly configService: ConfigService) {
    super();
    this.setLogLevels(this.getLogLevels());
  }

  private getLogLevels(): Array<
    'error' | 'warn' | 'log' | 'debug' | 'verbose'
  > {
    const logLevel = this.configService.get<string>('LOG_LEVEL', 'log');

    switch (logLevel.toLowerCase()) {
      case 'error':
        return ['error'];
      case 'warn':
        return ['error', 'warn'];
      case 'log':
        return ['error', 'warn', 'log'];
      case 'debug':
        return ['error', 'warn', 'log', 'debug'];
      case 'verbose':
        return ['error', 'warn', 'log', 'debug', 'verbose'];
      default:
        return ['error', 'warn', 'log'];
    }
  }
}
