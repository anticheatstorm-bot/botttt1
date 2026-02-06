export type CommandHandler<TCommand, TResult> = (command: TCommand) => Promise<TResult> | TResult;

export class CommandBus {
  private handlers = new Map<string, CommandHandler<unknown, unknown>>();

  register<TCommand, TResult>(type: string, handler: CommandHandler<TCommand, TResult>): void {
    if (this.handlers.has(type)) {
      throw new Error(`Command handler already registered for type: ${type}`);
    }
    this.handlers.set(type, handler as CommandHandler<unknown, unknown>);
  }

  async execute<TCommand, TResult>(type: string, command: TCommand): Promise<TResult> {
    const handler = this.handlers.get(type);
    if (!handler) {
      throw new Error(`No command handler registered for type: ${type}`);
    }
    return (await handler(command)) as TResult;
  }
}
