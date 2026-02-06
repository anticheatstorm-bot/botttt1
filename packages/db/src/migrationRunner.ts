export interface Migration {
  id: string;
  name: string;
  up: string;
  down?: string;
}

export interface MigrationClient {
  query<T = unknown>(sql: string, params?: unknown[]): Promise<{ rows: T[] }>;
}

export class MigrationRunner {
  constructor(private client: MigrationClient, private migrations: Migration[]) {}

  async init(): Promise<void> {
    await this.client.query(
      `CREATE TABLE IF NOT EXISTS schema_migrations (
        id text PRIMARY KEY,
        name text NOT NULL,
        applied_at timestamptz NOT NULL DEFAULT now()
      )`,
    );
  }

  async appliedIds(): Promise<Set<string>> {
    const result = await this.client.query<{ id: string }>(
      "SELECT id FROM schema_migrations",
    );
    return new Set(result.rows.map((row) => row.id));
  }

  async migrateUp(): Promise<Migration[]> {
    await this.init();
    const applied = await this.appliedIds();
    const pending = this.migrations.filter((migration) => !applied.has(migration.id));

    for (const migration of pending) {
      await this.client.query("BEGIN");
      try {
        await this.client.query(migration.up);
        await this.client.query(
          "INSERT INTO schema_migrations (id, name) VALUES ($1, $2)",
          [migration.id, migration.name],
        );
        await this.client.query("COMMIT");
      } catch (error) {
        await this.client.query("ROLLBACK");
        throw error;
      }
    }

    return pending;
  }
}
