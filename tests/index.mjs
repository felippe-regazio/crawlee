console.log('[TEST] Tests will wait 3 secs to test server to start.\n');

setTimeout(() => {
  console.log('');

  import('./spec/import.test.mjs');
  import('./spec/cli.test.mjs');
  import('./spec/scrap.test.mjs');
}, 3000);
