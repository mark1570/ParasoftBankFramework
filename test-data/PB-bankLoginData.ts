import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface InvalidLogin extends LoginCredentials {
  name: string;
  error: string;
}

export function getValidLoginCredentials(): LoginCredentials {
  const credentialsFile = resolve(__dirname, 'PB-bankLogin.local.json');

  if (!existsSync(credentialsFile)) {
    throw new Error(
      'Create test-data/PB-bankLogin.local.json with username and password to run the valid-login test.'
    );
  }

  const credentials: unknown = JSON.parse(readFileSync(credentialsFile, 'utf8'));
  if (
    typeof credentials !== 'object' ||
    credentials === null ||
    !('username' in credentials) ||
    typeof credentials.username !== 'string' ||
    !credentials.username ||
    !('password' in credentials) ||
    typeof credentials.password !== 'string' ||
    !credentials.password
  ) {
    throw new Error('The local ParaBank login data must contain non-empty username and password strings.');
  }

  return { username: credentials.username, password: credentials.password };
}

export const invalidLogins: InvalidLogin[] = [
  {
    name: 'invalid credentials',
    username: 'invalid-user',
    password: 'invalid-password',
    error: 'The username and password could not be verified.',
  },
  {
    name: 'valid username with wrong password',
    username: 'known-user',
    password: 'wrong-password',
    error: 'The username and password could not be verified.',
  },
  {
    name: 'empty credentials',
    username: '',
    password: '',
    error: 'Please enter a username and password.',
  },
];