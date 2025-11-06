import { request, FullConfig } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const AUTH_FILE = path.join(__dirname, '../userapi.json');

async function globalSetup(config: FullConfig) {
  const apiContext = await request.newContext();

  console.log('Attempting API login...');

  const response = await apiContext.post(
    'https://quickpizza.grafana.com/api/users/token/login?set_cookie=true',
    {
      data: {
        username: 'default',
        password: '12345678',
      },
    }
  );

  if (!response.ok()) {
    const errorBody = await response.text();
    throw new Error(
      `API Login failed with status ${response.status()}.\nResponse: ${errorBody}`
    );
  }

  const storageState = await apiContext.storageState();

  const authDir = path.dirname(AUTH_FILE);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }

  fs.writeFileSync(AUTH_FILE, JSON.stringify(storageState));

  console.log('✅ Login successful! Session saved to:', AUTH_FILE);
}

export default globalSetup;
