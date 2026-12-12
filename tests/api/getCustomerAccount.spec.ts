import { test, expect } from '@playwright/test';

test('Fetch customers account from Swagger', async ({ request }) => {
  const response = await request.get(
    'https://parabank.parasoft.com/parabank/services/bank/customers/18095/accounts',
    { headers: { Accept: 'application/json' } }
  );
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  console.log('Response Body:', responseBody);
});