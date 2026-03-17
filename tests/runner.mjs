import path from 'path';
import { execSync } from 'child_process';

const __dirname = new URL('.', import.meta.url).pathname;
const __binpath = path.resolve(__dirname, '..', 'src', 'cli.mjs');

export function fail(...msgs) {
  console.error('*** FAILED ***', ...msgs);
  process.exit(1);  
}

export async function test(description, callback) {
  console.log(`[TEST]: ${description}\n`);

  try {
    await callback();
  } catch (error) {
    fail(error);
  }
}

export function cliexec(cmd) {
  return execSync(`${__binpath} ${cmd}`).toString().trim();
}
