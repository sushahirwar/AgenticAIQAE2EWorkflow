import { Page } from '@playwright/test';
import path from 'path';

export async function captureScreenshot(page: Page, name: string) {
  const safeName = name.replace(/[^a-zA-Z0-9_-]/g, '_');
  const outputPath = path.join(process.cwd(), 'reports', 'screenshots', `${safeName}.png`);
  await page.screenshot({ path: outputPath, fullPage: true });
  return outputPath;
}
