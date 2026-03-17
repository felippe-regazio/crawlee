#!/usr/bin/env node

import { scrap, version } from '../src/index.mjs';

(function() {
  const args = process.argv.slice(2);
  
  const params = {
    urls: args.filter(item => !item.startsWith('--')),
    opts: args
      .filter(item => item.startsWith('--'))
      .reduce((obj, item) => {
        return Object.assign(obj, { [item.split('=')[0]]: item.split('=')[1] || '' })
      }, {})
  };

  if (!args || !args.length) {
    return;
  }

  if (args.includes('--version')) {
    console.log(version());
    return;
  }

  if (args.includes('--params')) {
    console.log(JSON.stringify(params, null, 2));
    return;
  }

  const loading = setInterval(() => {
    '.'
  }, 1000);

  Promise
    .allSettled(params.urls.map(scrap))
    .then(data => {
      console.log(JSON.stringify(data, null, 2));
    })
    .finally(() => {
      clearInterval(loading);
    });
})();