import { site } from '@/lib/content';

// Open Graph fields that are the same on every page. Next merges metadata
// shallowly: a page that sets its own `openGraph` drops the root layout's
// entirely, so it has to spread these back in to keep them.
export const sharedOpenGraph = {
  type: 'website',
  siteName: site.name,
  locale: 'vi_VN',
};
