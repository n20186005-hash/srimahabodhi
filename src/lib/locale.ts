export type Locale = 'si' | 'en';

export function localPath(path: string, locale: Locale) {
  return locale === 'en' && path.startsWith('/') && !path.startsWith('//') ? `/en${path}` : path;
}

export function alternateLinks(path: string, site: URL) {
  return (['si', 'en', 'x-default'] as const).map((language) => ({
    language,
    href: new URL(localPath(path, language === 'en' ? 'en' : 'si'), site).href,
  }));
}
