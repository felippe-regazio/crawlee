import normalizeUrl from "./normalize-url.mjs";

export async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function absoluteURL(path, root, normalizeUrlOptions) {
  const buildUrl = () => {
    if (path.startsWith('/')) {
      return root+path;
    }
  
    try {
      new URL(path);
      return path;
    } catch {
      return `${root}/${path}`;
    }
  }

  return normalizeUrl(buildUrl(), normalizeUrlOptions);
}

export function getOrigin(url) {
  try {
    return new URL(url).origin;
  } catch(error) {
    throw new Error(`Error while trying to extract origin from "${url}": `, error);
  }
}
