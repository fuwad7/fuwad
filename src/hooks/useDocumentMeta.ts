import { useEffect } from 'react';
import { profileConfig } from '../data/profile';

interface DocumentMetaOptions {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
}

export function useDocumentMeta({
  title,
  description,
  path = '/',
  type = 'website',
}: DocumentMetaOptions) {
  useEffect(() => {
    const fullTitle = title.includes(profileConfig.brandName)
      ? title
      : `${title} — ${profileConfig.brandName}`;
    document.title = fullTitle;

    const canonicalUrl = `${profileConfig.contact.websiteUrl}${path === '/' ? '' : path}`;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path, type]);
}

