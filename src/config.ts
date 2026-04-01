import { LoggerBuilder } from './logger-builder';
import { LoggerOptions } from './types';

/**
 * 创建简化的日志配置
 * @param options 日志选项
 * @returns Winston配置
 */
export function createLoggerConfig(options: LoggerOptions = {}) {
  const builder = new LoggerBuilder(options);
  return builder.createLoggerConfig();
}

/**
 * 预设配置
 */
export const LoggerPresets = {
  /** 开发环境配置 */
  development: {
    config: {
      level: 'debug',
      enableColors: true,
      fileFormat: 'simple' as const,
    },
  },
  /** 生产环境配置 */
  production: {
    config: {
      level: 'info',
      enableColors: false,
      fileFormat: 'json' as const,
      maxFileSize: 50 * 1024 * 1024, // 50MB
      maxFiles: 10,
    },
  },
  /** 测试环境配置 */
  test: {
    config: {
      level: 'error',
      enableColors: false,
      fileFormat: 'simple' as const,
      logPath: './test-logs',
    },
  },
};
