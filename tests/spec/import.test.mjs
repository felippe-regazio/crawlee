import { scrap } from '../../src/index.mjs';

if (!scrap || typeof scrap !== 'function') {
  throw new Error('ESM Import Failed!');
}
