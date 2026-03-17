import { test, fail } from '../runner.mjs';
import { scrap } from "../../src/scrapper.mjs";

console.log('>>> SCRAP\n')

test('Valid page Scrap', async () => {
  const target = 'http://localhost:8000';
  const result = await scrap(target);

  const check = [
    typeof result.pageData === 'object',
    !!result.pageData.headers['content-type'],
    result.url === target,
    result.error === null,
    result.pageData.status === 200,
    result.pageData.html === false,
    result.pageData.title === 'The Digital Garden | My Minimal Blog',
    Array.isArray(result.pageData.meta),
    result.pageData.meta.some(item => item.name === 'viewport'),
    result.pageData.links.length === 4,
    !result.pageData.redirects.length,
    result.pageData.text.length > 300,
    result.pageData.text.includes('Morning Routines for Developers')
  ];

  check.forEach((item, index) => {
    if(!item) {
      fail(`Scrap check failed on condition check - index ${index}`);
    }
  })
});

test('Invalid page Scrap', async () => {
  const target = 'https://localhost:8000';
  const result = await scrap(target);
  
  if (!result.error) {
    fail('An invalid https page should return an error property');
  }
});

test('404 page Scrap', async () => {
  const target = 'http://localhost:8000/not-found';
  const result = await scrap(target);
  
  if (result.status !== 404) {
    fail('A 404 page should return status 404 property');
  }
});