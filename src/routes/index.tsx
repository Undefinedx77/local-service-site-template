import { createFileRoute } from '@tanstack/react-router';
import { LandingPage } from '@/components/site/LandingPage';
import { site } from '@/lib/site';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: `${site.name}: ${site.tagline}` },
      { name: 'description', content: site.description },
      { property: 'og:title', content: site.name },
      { property: 'og:description', content: site.description },
      { property: 'og:type', content: 'website' },
      ...(site.demo ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
  }),
  component: () => <LandingPage site={site} />,
});
