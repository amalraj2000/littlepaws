/** Names of required settings that are missing on this server (never the values). */
export function missingEnv(): string[] {
  const missing: string[] = [];
  if (!process.env.TURSO_DATABASE_URL) missing.push("TURSO_DATABASE_URL");
  if (!process.env.TURSO_AUTH_TOKEN) missing.push("TURSO_AUTH_TOKEN");
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 16) missing.push("SESSION_SECRET (16+ characters)");
  return missing;
}
