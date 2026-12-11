const DEV = process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'test';

class Logger {
  private logger: any;

  constructor(logger?: typeof console) {
    this.logger = logger || {
      warn: () => {},
    };
  }

  console(level: string, msg: string, component: any) {
    this.logger[level](component ? `[${component}]: ${msg}` : msg);
  }

  warn(condition: any, msg: string, component: any) {
    if (DEV) {
      if (condition) {
        this.console('warn', msg, component);
      }
    }
  }

  verbose(msg: string, prefix: string) {
    if (DEV) {
      this.console('log', msg, prefix);
    }
  }
}
export { Logger };
export default new Logger(console);
