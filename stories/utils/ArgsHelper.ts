type Keys<P extends {} | undefined> = P extends {} ? keyof P : never;

export type Args<P extends {} | undefined, Prefix extends string> = P extends {} ? {
  [Key in Keys<P> as Key extends string ? `${Prefix}_${Key}` : never]: P[Key];
} & Record<`${Prefix}__show`, boolean>
  : never;

export class ArgsHelper<Prefix extends string, D extends {} | undefined, P extends {} | undefined = D> {
  private readonly prefix: Prefix;
  private readonly defaults: any = {};

  private readonly showKey: `${Prefix}__show`;

  public readonly defaultShow: boolean = false;

  constructor(prefix: Prefix, defaults: D) {
    this.prefix = prefix;
    this.defaults = defaults;
    this.showKey = `${prefix}__show`;
  }

  public static argsFor(items: Array<ArgsHelper<any, any>>) {
    return items.reduce<any>((acc, item) => {
      Object.entries(item.getArgs()).forEach(([key, value]) => {
        acc[key] = value;
      });

      return acc;
    }, {});
  }

  public static typesFor(items: Array<ArgsHelper<any, any>>) {
    return items.reduce<any>((acc, item) => {
      Object.entries(item.getArgTypes()).forEach(([key, value]) => {
        acc[key] = value;
      });

      return acc;
    }, {});
  }

  public getArgs(): Args<D, Prefix> {
    const args = Object.entries(this.defaults).reduce<any>((acc, [key, value]) => {
      acc[`${this.prefix}_${key}`] = value;

      return acc;
    }, {});

    return {
      ...args,
      [this.showKey]: this.defaultShow,
    };
  }

  public getArgTypes(): Partial<Record<keyof Args<D, Prefix>, any>> {
    const result: any = {
      [this.showKey]: { control: { type: 'boolean' }, table: { category: this.prefix } },
    };

    Object.entries(this.defaults).forEach(([key, value]) => {
      const type = this.getStorybookControlType(value);
      const resultKey = `${this.prefix}_${key}` as keyof Args<D, Prefix>;

      result[resultKey] = {
        control: { type: type },
        if: { arg: this.showKey },
        table: { category: this.prefix },
        ...this.extendedArgTypes()[resultKey] ?? {},
      };
    });

    return result;
  }

  public getProps(args: Args<D, Prefix>): P | undefined {
    if (!args[this.showKey]) {
      return undefined;
    }

    return Object.entries(args).reduce<any>((acc, [key, value]) => {
      if (key !== this.showKey) {
        acc[key.slice(this.prefix.length + 1)] = value;
      }

      return acc;
    }, {});
  }

  protected extendedArgTypes(): Partial<Record<keyof Args<D, Prefix>, any>> {
    return {};
  }

  private getStorybookControlType(value: unknown) {
    const type = typeof value === 'string'
      ? 'text'
      : typeof value === 'number'
        ? 'number'
        : typeof value === 'boolean'
          ? 'boolean'
          : 'object';

    return type;
  }
}
