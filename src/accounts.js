const accountsKey = 'ridewave-accounts';
const sessionKey = 'ridewave-session';

function readAccounts() {
  return JSON.parse(localStorage.getItem(accountsKey) ?? '[]');
}

async function derivePassword(password, salt) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: Uint8Array.from(salt), iterations: 600000, hash: 'SHA-256' },
    key, 256
  );
  return Array.from(new Uint8Array(bits)).join(',');
}

export function getSessionUser() {
  try {
    const id = sessionStorage.getItem(sessionKey);
    return readAccounts().find((account) => account.id === id) ?? null;
  } catch {
    return null;
  }
}

export async function registerAccount({ name, email, password }) {
  const displayName = name.trim();
  const address = email.trim().toLowerCase();
  if (!displayName || !address || password.length < 8) {
    throw new Error('Enter your name, email, and a password with at least 8 characters.');
  }

  const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
  const passwordHash = await derivePassword(password, salt);
  const accounts = readAccounts();
  if (accounts.some((account) => account.email === address)) {
    throw new Error('An account with this email already exists on this browser.');
  }

  localStorage.setItem(accountsKey, JSON.stringify([
    ...accounts,
    { id: crypto.randomUUID(), name: displayName, email: address, salt, passwordHash },
  ]));
}

export async function signIn(email, password) {
  const address = email.trim().toLowerCase();
  const account = readAccounts().find((entry) => entry.email === address);
  if (!account || await derivePassword(password, account.salt) !== account.passwordHash) {
    throw new Error('The email or password is incorrect.');
  }

  sessionStorage.setItem(sessionKey, account.id);
  return account;
}

export function signOut() {
  sessionStorage.removeItem(sessionKey);
}
