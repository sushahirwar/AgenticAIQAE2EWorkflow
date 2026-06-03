import fs from 'fs';
import path from 'path';

export function saveReport(filename: string, content: string) {
  const reportsDir = path.join(process.cwd(), 'reports');
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }
  const filePath = path.join(reportsDir, filename);
  fs.writeFileSync(filePath, content, 'utf-8');
  return filePath;
}
