export type EventHandler<TEvent> = (event: TEvent) => Promise<void> | void;

export class EventBus {
  private handlers = new Map<string, Set<EventHandler<unknown>>>();

  on<TEvent>(type: string, handler: EventHandler<TEvent>): void {
    if (!this.handlers.has(type)) {
      this.handlers.set(type, new Set());
    }
    this.handlers.get(type)?.add(handler as EventHandler<unknown>);
  }

  off<TEvent>(type: string, handler: EventHandler<TEvent>): void {
    this.handlers.get(type)?.delete(handler as EventHandler<unknown>);
  }

  async emit<TEvent>(type: string, event: TEvent): Promise<void> {
    const handlers = this.handlers.get(type);
    if (!handlers) {
      return;
    }
    await Promise.all([...handlers].map((handler) => handler(event)));
  }
}
