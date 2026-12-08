import { useEffect } from 'react';
import { ROUTES_META, SITE_ORIGIN } from '../data/routesMeta';

interface PageSEOProps {
  path: string;
}

export const PageSEO: React.FC<PageSEOProps> = ({ path }) => {
  useEffect(() => {
    const meta = ROUTES_META.find((r) => r.path === path) ?? ROUTES_META[0];
    document.title = meta.title;

    const canonicalUrl = `${SITE_ORIGIN}${meta.path === '/' ? '/' : meta.path}`;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);

    const schemaId = 'aimk-org-schema';
    let script = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'PoliticalParty',
      name: 'Ahilaindiyarmakkalkatchi (AIMK)',
      alternateName: 'அகில இந்தியர் மக்கள் கட்சி',
      url: SITE_ORIGIN,
      logo: `${SITE_ORIGIN}/assets/party-logo.jpg`,
      leader: {
        '@type': 'Person',
        name: 'PMK Senthilkumar',
        jobTitle: 'Party Leader & National President',
      },
      email: 'secretariat@ahilaindiyarmakkalkatchi.org',
      sameAs: ['https://github.com/india-cell-aimk'],
    });
  }, [path]);

  return null;
};
