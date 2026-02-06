export interface ConfigLoaderOptions<TConfig> {
  defaults: TConfig;
  source?: Partial<TConfig>;
}

export class ConfigLoader<TConfig extends Record<string, unknown>> {
  constructor(private options: ConfigLoaderOptions<TConfig>) {}

  load(): TConfig {
    return {
      ...this.options.defaults,
      ...this.options.source,
    } as TConfig;
  }
}
