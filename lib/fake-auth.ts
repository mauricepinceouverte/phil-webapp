const AUTH_VERSION = 'v1';
const STORAGE_KEY = 'phil-webapp.fake-session';
const CREDENTIAL_HASH = 'a77b5b35696187ac69a5eb3148f9f537ce5197d8468cc1b184ad3571ecc8d9f9';
const SESSION_HASH = '37f4be1fe9bab6805092d79ce57e7e8e4134e77758a96f216d29c418f47ea14e';
const SALT_A = 'north-atlantic';
const SALT_B = 'glass-cockpit';
const SESSION_SCOPE = 'phil-webapp';

function normalizeUsername(username: string): string {
  return username.trim().toLowerCase();
}

function normalizePassword(password: string): string {
  return password.trim();
}

async function sha256(input: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const buffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buffer))
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('');
}

export async function hashCredential(username: string, password: string): Promise<string> {
  return sha256(`${SALT_A}::${normalizeUsername(username)}::${normalizePassword(password)}::${SALT_B}`);
}

export async function createStoredSessionValue(): Promise<string> {
  const token = await sha256(`session::${CREDENTIAL_HASH}::${SESSION_SCOPE}`);
  return `${AUTH_VERSION}.${token}`;
}

export async function isValidCredential(username: string, password: string): Promise<boolean> {
  return (await hashCredential(username, password)) === CREDENTIAL_HASH;
}

export async function hasActiveSession(): Promise<boolean> {
  if (typeof window === 'undefined') {
    return false;
  }

  const expected = await createStoredSessionValue();
  return window.localStorage.getItem(STORAGE_KEY) === expected;
}

export async function persistSession(): Promise<void> {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, await createStoredSessionValue());
}

export function clearSession(): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}

export const fakeAuthConfig = {
  sessionHash: SESSION_HASH,
  storageKey: STORAGE_KEY,
} as const;
