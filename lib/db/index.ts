import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ||
  process.env.DIRECT_URL ||
  "";

declare global {
  var _postgresClient: ReturnType<typeof postgres> | undefined;
}

const client =
  globalThis._postgresClient ??
  postgres(connectionString, {
    prepare: false, // Required for Supabase transaction pooler (PgBouncer)
    max: 1, // Suitable for serverless functions
  });

if (process.env.NODE_ENV !== "production") {
  globalThis._postgresClient = client;
}

export const db = drizzle(client, { schema });
