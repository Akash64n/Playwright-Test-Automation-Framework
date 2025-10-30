import { test as base } from '@playwright/test';
import Login from '../page/LoginPage';

type Fixtures = {
  login: Login;
};

export const test = base.extend<Fixtures>({

  login: async ({ page }, use) => {
    const login = new Login(page);
    await use(login);
  },
});

export const expect = base.expect;
