import { randomUUID } from "crypto";

export type QueueType = "audit" | "reporting" | "notification";

export interface RedisClient {
  lPush(key: string, value: string): Promise<number>;
  rPop(key: string): Promise<string | null>;
}

export interface JobPayload {
  id: string;
  type: QueueType;
  data: Record<string, unknown>;
  createdAt: string;
}

export class RedisQueue {
  constructor(private client: RedisClient, private namespace = "queue") {}

  async enqueue(type: QueueType, data: Record<string, unknown>): Promise<JobPayload> {
    const job: JobPayload = {
      id: randomUUID(),
      type,
      data,
      createdAt: new Date().toISOString(),
    };
    await this.client.lPush(this.key(type), JSON.stringify(job));
    return job;
  }

  async dequeue(type: QueueType): Promise<JobPayload | null> {
    const raw = await this.client.rPop(this.key(type));
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as JobPayload;
  }

  private key(type: QueueType): string {
    return `${this.namespace}:${type}`;
  }
}
