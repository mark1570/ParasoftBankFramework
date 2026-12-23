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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function getValidLoginCredentials(): LoginCredentials {
  const credentialsFile = resolve(__dirname, 'PB-bankLogin.local.json');

  if (!existsSync(credentialsFile)) {
    throw new Error(
      'Create test-data/PB-bankLogin.local.json with username and password to run the valid-login test.'
    );
  }

  const credentials: unknown = JSON.parse(readFileSync(credentialsFile, 'utf8'));
  if (!isRecord(credentials)) {
    throw new Error('The local ParaBank login data must contain non-empty username and password strings.');
  }

  const { username, password } = credentials;
  if (typeof username !== 'string' || !username || typeof password !== 'string' || !password) {
    throw new Error('The local ParaBank login data must contain non-empty username and password strings.');
  }

  return { username, password };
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