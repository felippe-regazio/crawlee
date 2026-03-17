export async function getPagePlainText(page, sconf = {}) {
  return page.evaluate(config => {
    const $baseElement = document.cloneNode(true).querySelector(config.htmlToText.baseElement);
    const $ignoredElementsArray = Array.from($baseElement.querySelectorAll(config.htmlToText.ignoreElements.join(',')));

    const result = Array.from($baseElement.querySelectorAll('*'))
      .map($el => {
        if ($ignoredElementsArray.includes($el)) {
          return '';
        }
        
        if ($el.hasAttribute('href')) {
          $el.textContent = `${$el.textContent} (${$el.getAttribute('href')})`
        }
        
        if (config?.htmlToText?.tagPrefix?.length) {
          config.htmlToText.tagPrefix.map(item => {
            if ($el.tagName.toLowerCase() === item.tag.toLowerCase()) {
              $el.textContent = (item.prefix ? item.prefix+' ' : '')+($el.textContent || '');
            }
          });
        }

        const text = Array.from($el.childNodes)
          .filter(node => (node.nodeType === node.TEXT_NODE && node.length))
          .map(node => node.textContent.trim());

        return text;
      })
      .flat()
      .filter(Boolean)
      .join(config.htmlToText.joinWith || ' ');

    return result;
  }, sconf);
}
