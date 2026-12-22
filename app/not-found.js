import NotFoundContent from './NotFoundContent';
import { sharedOpenGraph } from '@/lib/openGraph';
import vi from '@/locales/vi.json';

// Served for every unknown URL from one prerendered page whose own path is
// /_not-found, which the host also answers directly with a 200. Without these
// overrides the root layout's './' canonical would make every broken link
// point search engines at that path as if it were a real page.
export const metadata = {
  title: vi.pages.notFound.crumb,
  description: vi.pages.notFound.description,
  robots: { index: false },
  alternates: { canonical: null },
  openGraph: sharedOpenGraph,
};

export default function NotFound() {
  return <NotFoundContent />;
}
