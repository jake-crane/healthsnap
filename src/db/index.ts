import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

// The pool connects lazily, so importing this during `next build` is safe
// without a database. Warn instead of throwing, so the build still works, but
// make a missing URL obvious: pg would otherwise quietly try localhost:5432.
if (!process.env.DATABASE_URL && process.env.NEXT_PHASE !== "phase-production-build") {
  console.warn("DATABASE_URL is not set; database queries will fail.");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const db = drizzle(pool, { schema });
