import * as winston from 'winston';
import * as path from 'path';
import * as fs from 'fs';
import {
  DEFAULT_LOGGER_CONFIG,
  ANSI_COLORS,
  LOG_LEVEL_COLORS,
} from './constants';
import { LoggerConfig, LoggerOptions } from './types';

export class LoggerBuilder {
  private config: LoggerConfig;

  constructor(options: LoggerOptions = {}) {
    this.config = {
      ...DEFAULT_LOGGER_CONFIG,
      ...options.config,
    };
  }

  /**
   * 创建Winston日志配置
   */
  createLoggerConfig(): winston.LoggerOptions {
    const {
      level,
      logPath,
      maxFileSize,
      maxFiles,
      enableColors,
      fileFormat,
    } = this.config;

    // 确保日志目录存在
    this.ensureLogDirectory(logPath);

    // 创建传输器
    const transports = this.createTransports(
      logPath,
      maxFileSize,
      maxFiles,
      fileFormat,
      enableColors,
    );

    return {
      level,
      format: this.createFileFormat(fileFormat),
      transports,
    };
  }

  /**
   * 创建文件格式
   */
  private createFileFormat(fileFormat: string) {
    const timestampFormat = winston.format.timestamp({
      format: 'YYYY/MM/DD HH:mm:ss',
    });

    return fileFormat === 'json'
      ? winston.format.combine(
          timestampFormat,
          winston.format.errors({ stack: true }),
          winston.format.json(),
        )
      : winston.format.combine(
          timestampFormat,
          winston.format.errors({ stack: true }),
          winston.format.printf(
            ({ timestamp, level, message, context }) => {
              const logLevel = level.toUpperCase();
              const contextName = context
                ? typeof context === 'string'
                  ? context
                  : JSON.stringify(context)
                : '';
              
              // 文件日志格式: [Nest] PID 时间戳 LOG [context] message
              const pid = process.pid;
              let result = `[Nest] ${pid} ${String(timestamp)} ${logLevel}`;
              
              if (contextName) {
                result += ` [${contextName}]`;
              }
              
              result += ` ${String(message)}`;
              
              return result;
            },
          ),
        );
  }

  /**
   * 创建传输器
   */
  private createTransports(
    logPath: string,
    maxFileSize: number,
    maxFiles: number,
    fileFormat: string,
    enableColors: boolean,
  ) {
    const transports: winston.transport[] = [];

    // 错误日志文件
    transports.push(
      new winston.transports.File({
        filename: path.join(logPath, 'error.log'),
        level: 'error',
        maxsize: maxFileSize,
        maxFiles,
        format: this.createFileFormat(fileFormat),
      }),
    );

    // 组合日志文件
    transports.push(
      new winston.transports.File({
        filename: path.join(logPath, 'combined.log'),
        maxsize: maxFileSize,
        maxFiles,
        format: this.createFileFormat(fileFormat),
      }),
    );

    // 控制台输出
    if (enableColors) {
      transports.push(
        new winston.transports.Console({
          format: this.createConsoleFormat(),
        }),
      );
    }

    return transports;
  }

  /**
   * 创建控制台格式
   */
  private createConsoleFormat() {
    const pid = process.pid;
    
    return winston.format.combine(
      winston.format.timestamp({
        format: 'YYYY/MM/DD HH:mm:ss',
      }),
      winston.format.printf(({ timestamp, level, message, context }) => {
        const logLevel = level.toUpperCase();
        const contextName = context
          ? typeof context === 'string'
            ? context
            : JSON.stringify(context)
          : '';

        // NestJS 格式: [Nest] PID - 时间戳 LOG 消息
        const nestPrefix = `${ANSI_COLORS.green}[Nest]${ANSI_COLORS.reset} ${ANSI_COLORS.yellow}${pid}${ANSI_COLORS.reset}`;
        const cyanTime = `${ANSI_COLORS.cyan}${String(timestamp)}${ANSI_COLORS.reset}`;
        
        // 日志级别使用对应颜色
        const levelColor =
          LOG_LEVEL_COLORS[logLevel as keyof typeof LOG_LEVEL_COLORS] ||
          ANSI_COLORS.reset;
        const coloredLevel = `${levelColor}${logLevel}${ANSI_COLORS.reset}`;
        
        // 构建最终格式
        let result = `${nestPrefix} - ${cyanTime} ${coloredLevel}`;
        
        // 如果有 context，添加到日志级别后面
        if (contextName) {
          result += ` [${ANSI_COLORS.yellow}${contextName}${ANSI_COLORS.reset}]`;
        }
        
        result += ` ${String(message)}`;
        
        return result;
      }),
    );
  }

  /**
   * 确保日志目录存在
   */
  private ensureLogDirectory(logPath: string): void {
    if (!fs.existsSync(logPath)) {
      fs.mkdirSync(logPath, { recursive: true });
    }
  }
}
