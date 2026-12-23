import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { getValidLoginCredentials } from '../test-data/PB-bankLoginData';
import { TransferFundsPage } from '../pages/TransferFundsPage';

test.describe('Transfer Funds', () => {
    test('should transfer funds between accounts', async ({ page }) => {
        const credentials = getValidLoginCredentials();
        const loginPage = new LoginPage(page);
        const registerPage = new RegisterPage(page); 
        const transferFundsPage = new TransferFundsPage(page);
        
        // 1. Log in using the configured valid customer credentials.
        await loginPage.open();
        await loginPage.login(credentials.username, credentials.password);  

        // 2. Navigate to the Transfer Funds page.
        await transferFundsPage.navigateTo('transfer-funds.htm');
        await transferFundsPage.verifyLoaded();     

        // 3. Transfer funds between accounts.
        const amount = '100';
        const fromAccount = '12345';  
        const toAccount = '67890';
        await transferFundsPage.transferFunds(amount, fromAccount, toAccount);   
        
        // 4. Verify that the transfer was successful.
        await transferFundsPage.verifyTransferSuccess();
    });
});