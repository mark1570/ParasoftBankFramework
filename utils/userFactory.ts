import { randomUUID } from 'node:crypto';

export type User = {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
};

export function createUser(): User {
  return {
    firstName: 'Test',
    lastName: 'User',
    street: '123 Test Street',
    city: 'Testville',
    state: 'CA',
    zipCode: '90210',
    phone: '555-0100',
    ssn: '123-45-6789',
    username: `pw-user-${randomUUID()}`,
    password: 'TestPassword123!',
  };
}
