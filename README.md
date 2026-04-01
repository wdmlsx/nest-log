# Nest Logger

一个通用的、可配置的 NestJS 日志模块，支持跨项目移植和打包成 npm 包。

## 特性

- 🌍 **跨项目移植** - 可以轻松在不同项目间复用
- 📦 **npm 包支持** - 可以打包发布为独立的 npm 包
- 🎨 **丰富的颜色支持** - 控制台输出带颜色，文件输出纯文本
- 📁 **文件自动分割** - 支持按大小自动分割日志文件
- 🔧 **灵活配置** - 支持预设配置和自定义配置
- 📝 **多种格式** - 支持 JSON 和简单文本格式

## 安装

```bash
npm install nest-logger
```

## 基本使用

### 1. 在 AppModule 中配置

```typescript
import { Module } from '@nestjs/common';
import { LoggerModule, LoggerPresets } from 'nest-logger';

@Module({
  imports: [
    LoggerModule.forRoot({
      config: {
        ...LoggerPresets.development.config,
        logPath: './logs',
        maxFileSize: 10 * 1024 * 1024, // 10MB
        maxFiles: 5,
      },
    }),
  ],
})
export class AppModule {}
```

### 2. 在 Service 中使用

```typescript
import { Injectable } from '@nestjs/common';
import { LoggerFactory, ILogger } from 'nest-logger';

@Injectable()
export class AppService {
  private readonly logger: ILogger;

  constructor(loggerFactory: LoggerFactory) {
    this.logger = loggerFactory.createLogger('AppService');
  }

  getHello(): string {
    this.logger.info('正在获取 Hello 消息');
    this.logger.warn('这是一个警告消息');
    this.logger.error('这是一个错误消息');
    this.logger.debug('这是一个调试消息');
    this.logger.verbose('这是一个详细消息');

    return 'Hello World!';
  }
}
```

## 配置选项

### LoggerConfig

```typescript
interface LoggerConfig {
  /** 日志级别 */
  level: string;
  /** 日志文件存储路径 */
  logPath: string;
  /** 日志文件拆分大小阈值（字节） */
  maxFileSize: number;
  /** 最大日志文件数量 */
  maxFiles: number;
  /** 是否启用颜色输出 */
  enableColors: boolean;
  /** 日志文件格式 */
  fileFormat: 'json' | 'simple';
}
```

### 预设配置

```typescript
// 开发环境
LoggerPresets.development
// 生产环境
LoggerPresets.production
// 测试环境
LoggerPresets.test
```

### 自定义配置示例

```typescript
LoggerModule.forRoot({
  config: {
    level: 'debug',
    logPath: './logs',
    maxFileSize: 50 * 1024 * 1024, // 50MB
    maxFiles: 10,
    enableColors: true,
    fileFormat: 'simple',
  },
})
```

## 日志格式

### 控制台输出（带颜色）

```
2026-03-30 01:44:45 AppService INFO: 正在获取 Hello 消息111
2026-03-30 01:44:45 AppService WARN: 这是一个警告消息2
2026-03-30 01:44:45 AppService ERROR: 这是一个错误消息3
```

- **时间**: 青色
- **类名**: 黄色
- **日志级别**: 对应级别颜色
- **消息内容**: 默认颜色

### 文件输出

- **error.log**: 只包含错误级别日志
- **combined.log**: 包含所有级别日志

## 高级用法

### 异步配置

```typescript
LoggerModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) => ({
    config: {
      level: configService.get('LOG_LEVEL', 'info'),
      logPath: configService.get('LOG_PATH', './logs'),
      enableColors: configService.get('NODE_ENV') === 'development',
    },
  }),
  inject: [ConfigService],
})
```

### 环境变量配置

```typescript
const config = {
  level: process.env.LOG_LEVEL || 'info',
  logPath: process.env.LOG_PATH || './logs',
  maxFileSize: parseInt(process.env.LOG_MAX_SIZE || '10485760'), // 10MB
  enableColors: process.env.NODE_ENV === 'development',
};
```

## API 文档

### LoggerFactory

```typescript
class LoggerFactory {
  createLogger(context?: string): ILogger
}
```

### ILogger

```typescript
interface ILogger {
  info(message: string, context?: string): void;
  warn(message: string, context?: string): void;
  error(message: string, trace?: string, context?: string): void;
  debug(message: string, context?: string): void;
  verbose(message: string, context?: string): void;
}
```

## 许可证

MIT
