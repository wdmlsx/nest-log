import { Module, Global } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { LoggerFactory } from './logger-factory';
import { LoggerOptions, LoggerConfig } from './types';
import { createLoggerConfig } from './config';

@Global()
@Module({
  providers: [LoggerFactory],
  exports: [LoggerFactory],
})
export class LoggerModule {
  /**
   * 同步配置Logger模块
   * @param options 配置选项
   * @param global 是否全局注册（默认true）
   */
  static forRoot(options: LoggerOptions = {}, global: boolean = true) {
    const loggerConfig = createLoggerConfig(options);

    const moduleConfig: any = {
      module: LoggerModule,
      imports: [WinstonModule.forRoot(loggerConfig)],
      providers: [LoggerFactory],
      exports: [LoggerFactory],
    };

    // 如果需要全局注册，添加@Global装饰器
    if (global) {
      return {
        ...moduleConfig,
        global: true,
      };
    }

    return moduleConfig;
  }

  /**
   * 异步配置Logger模块
   * @param options 异步配置选项
   * @param global 是否全局注册（默认true）
   */
  static forRootAsync(options: any, global: boolean = true) {
    const moduleConfig: any = {
      module: LoggerModule,
      imports: [WinstonModule.forRootAsync(options)],
      providers: [LoggerFactory],
      exports: [LoggerFactory],
    };

    // 如果需要全局注册，添加@Global装饰器
    if (global) {
      return {
        ...moduleConfig,
        global: true,
      };
    }

    return moduleConfig;
  }

  /**
   * 简化的配置方法 - 直接使用LoggerConfig
   * @param config 日志配置
   * @param global 是否全局注册（默认true）
   */
  static forConfig(config: LoggerConfig, global: boolean = true) {
    return LoggerModule.forRoot({ config }, global);
  }

  /**
   * 使用预设配置
   * @param presetName 预设名称
   * @param overrides 覆盖配置
   * @param global 是否全局注册（默认true）
   */
  static forPreset(
    presetName: 'development' | 'production' | 'test' | 'staging',
    overrides: Partial<LoggerConfig> = {},
    global: boolean = true,
  ) {
    const { LoggerPresets } = require('./config');
    const config = {
      ...LoggerPresets[presetName].config,
      ...overrides,
    };

    return LoggerModule.forConfig(config, global);
  }

  /**
   * 开发环境配置
   * @param overrides 覆盖配置
   */
  static forDevelopment(overrides: Partial<LoggerConfig> = {}) {
    return LoggerModule.forPreset('development', overrides);
  }

  /**
   * 生产环境配置
   * @param overrides 覆盖配置
   */
  static forProduction(overrides: Partial<LoggerConfig> = {}) {
    return LoggerModule.forPreset('production', overrides);
  }

  /**
   * 测试环境配置
   * @param overrides 覆盖配置
   */
  static forTest(overrides: Partial<LoggerConfig> = {}) {
    return LoggerModule.forPreset('test', overrides);
  }

  /**
   * 预发布环境配置
   * @param overrides 覆盖配置
   */
  static forStaging(overrides: Partial<LoggerConfig> = {}) {
    return LoggerModule.forPreset('staging', overrides);
  }
}
