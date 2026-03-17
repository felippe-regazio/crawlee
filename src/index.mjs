import { resolve } from 'path';
import { readFileSync } from 'fs';

export { scrap } from './scrapper.mjs';

export function version() {
  const pkgpath = resolve(import.meta.dirname, '..', 'package.json');
  return JSON.parse(readFileSync(pkgpath, 'utf-8')).version;
}
