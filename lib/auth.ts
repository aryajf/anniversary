/**
 * The builder logs in with a username, not an email. Supabase Auth is
 * email-based, so we map a username to a synthetic (non-deliverable) email.
 * The same mapping is used by scripts/seed.mjs when creating the account.
 */
export const AUTH_EMAIL_DOMAIN = "anniversary.app";

export function usernameToEmail(username: string): string {
  return `${username.trim().toLowerCase()}@${AUTH_EMAIL_DOMAIN}`;
}
