import { ConfigService } from '@nestjs/config';

export interface AppConfig {
  port: number;
  nodeEnv: string;
  logLevel: string;
}

export const appConfig = (configService: ConfigService): AppConfig => ({
  port: configService.get<number>('PORT', 3000),
  nodeEnv: configService.get<string>('NODE_ENV', 'development'),
  logLevel: configService.get<string>('LOG_LEVEL', 'log'),
});
