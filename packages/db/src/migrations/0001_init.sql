-- Example migration
CREATE TABLE IF NOT EXISTS audit_log (
  id uuid PRIMARY KEY,
  event text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
