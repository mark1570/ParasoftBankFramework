import { test, expect } from '@playwright/test';

test('Create a new account', async ({ request }) => {
  const accountsRes = await request.get(
    'https://parabank.parasoft.com/parabank/services/bank/customers/18095/accounts',
    { headers: { Accept: 'application/json' } }
  );
  const accounts = await accountsRes.json();
  const fromAccountId = accounts[0].id;

  const response = await request.post(
    'https://parabank.parasoft.com/parabank/services/bank/createAccount',
    {
      params: { customerId: 18095, newAccountType: 1, fromAccountId },
      headers: { Accept: 'application/json' },
    }
  );

  console.log(response.status(), await response.text());
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.customerId).toBe(18095);
});