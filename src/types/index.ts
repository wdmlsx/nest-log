export interface LoggerConfig {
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

export interface LoggerOptions {
  /** 应用名称 */
  appName?: string;
  /** 自定义配置 */
  config?: Partial<LoggerConfig>;
}
