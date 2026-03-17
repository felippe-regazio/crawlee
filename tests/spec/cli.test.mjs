import { test, fail, cliexec } from '../runner.mjs';

console.log('>>> CLI\n')

test('Call with no args must quit gracefully', () => {
  cliexec('');
});

test('Call with --version must print version', () => {
  const cmd = '--version';
  const version = cliexec(cmd);

  if (!version || typeof version !== 'string') {
    fail(cmd);
  }
});

test('Call with --params must print params', () => {
  const cmd = 'https://example.com/a https://example.com/b --params --test=1';
  const out = cliexec(cmd);
  const params = JSON.parse(out);

  if (
    !params.urls.includes('https://example.com/a')
    || !params.urls.includes('https://example.com/a')
    || !params.urls.includes('https://example.com/b')
    || params.opts['--params'] !== ''
    || params.opts['--test'] !== '1' 
  ) {
    fail(cmd);
  }
});
