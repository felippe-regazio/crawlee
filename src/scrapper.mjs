import puppeteer from 'puppeteer';
import { getPagePlainText } from './html-to-txt.mjs';
import { absoluteURL, delay, getOrigin } from './helpers.mjs';
import DEFAULT_CONFIG from './default-config.mjs';

async function openPage(url, browser, config) {
  const page = await browser.newPage();

  const response = await page.goto(url, {
    waitUntil: 'networkidle2',
  });

  await delay(config.waitAfterPageLoaded);
  return { page, response };
}

async function getAllPageLinks(page, origin, config) {
  const linksAttrs = [
    "href",
    "action",
    "src",
    "codebase",
    "cite",
    "longdesc",
    "profile",
    "usemap",
    "classid",
    "data",
    "formaction",
    "srcset",
    "archive",    
  ]
    .map(attr => {
      return page.$$eval(`[${attr}]`, (list, attr) => {
        return list?.map($el => $el.getAttribute(attr));
      }, attr);
    })

  const executedSelectors = await Promise.allSettled(linksAttrs);
  const linkList = executedSelectors.map(result => result.value).flat();
  const deduplicatedLinkList = Array.from(new Set(linkList)).map(link => absoluteURL(link, origin, config.normalizeUrl));

  return deduplicatedLinkList;
}

async function getMetatags(page) {
  return page.evaluate(() => {
    const list = [];

    document.querySelectorAll('meta').forEach($meta => {
      const attrs = {};

      for(let attr of $meta.attributes) {
        attrs[attr.name] = attr.value;
      }

      list.push(attrs);
    });

    return list;
  });  
}

export async function initHeadlessBrowser() {
  return await puppeteer.launch({
    headless: 'new'
  });
}

export async function scrap(url, options = {}) {
  try {
    const config = { ...DEFAULT_CONFIG, ...options };
    const origin = getOrigin(url);
    const browser = options.browser || await initHeadlessBrowser();
    const { page, response } = await openPage(url, browser, config);

    const result = {
      url,
      error: null,
      pageData: {
        title:     config.pageData.title && await page.title(),
        status:    config.pageData.status && response.status(),
        html:      config.pageData.html && await page.content(),
        headers:   config.pageData.headers && response.headers(),
        meta:      config.pageData.meta && await getMetatags(page),
        links:     config.pageData.links && await getAllPageLinks(page, origin, config),
        redirects: config.pageData.redirects && response.request().redirectChain().map(r => r.url()),
        text:      config.pageData.text && await getPagePlainText(page, config),
      }
    };

    await page.close();
    return result;
  } catch (error) {
    return {
      url,
      error: error.message,
      page: null,
    }
  }
}
