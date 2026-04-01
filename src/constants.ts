import { LoggerConfig } from './types';

export const DEFAULT_LOGGER_CONFIG: LoggerConfig = {
  level: 'info',
  logPath: './logs',
  maxFileSize: 10 * 1024 * 1024, // 10MB
  maxFiles: 5,
  enableColors: true,
  fileFormat: 'simple',
};

export const ANSI_COLORS = {
  reset: '\x1b[0m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
  blue: '\x1b[34m',
} as const;

export const LOG_LEVEL_COLORS = {
  INFO: ANSI_COLORS.green,
  WARN: ANSI_COLORS.yellow,
  ERROR: ANSI_COLORS.red,
  DEBUG: ANSI_COLORS.blue,
  VERBOSE: ANSI_COLORS.magenta,
} as const;
