// index.html (نسخهٔ اصلی برنامه) را در پوشهٔ www کپی می‌کند تا Capacitor آن را داخل APK بگذارد.
import { mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(join(root, 'www'), { recursive: true });
copyFileSync(join(root, 'index.html'), join(root, 'www', 'index.html'));
console.log('www/index.html ready');
