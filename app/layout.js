import { Nunito } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FaqWidget from '@/components/FaqWidget';
import AnnouncementPopup from '@/components/AnnouncementPopup';
import PageTransition from '@/components/PageTransition';
import { LanguageProvider } from '@/context/LanguageContext';
import { site } from '@/lib/content';
import { sharedOpenGraph } from '@/lib/openGraph';

// One rounded family for headings and body, with the Vietnamese subset so
// diacritics come from the same font instead of a system fallback.
const nunito = Nunito({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-display',
  display: 'swap',
});

const siteDescription =
  'TTC-Infotech - Đối tác công nghệ thông tin: phân phối thiết bị, tích hợp hệ thống và dịch vụ kỹ thuật cho doanh nghiệp trên 25 năm.';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: siteDescription,
  // Every page names itself as the canonical URL. The site answers on more than
  // one host (the custom domain and the *.vercel.app deployment URL both serve
  // 200 with identical content), so without this crawlers see two copies of
  // every page and have to guess which one to index.
  alternates: { canonical: './' },
  // Only the fields that are the same on every page live here. Metadata is
  // merged SHALLOWLY, so an `openGraph` object in this layout is inherited
  // whole by every page that doesn't define its own: a title or description
  // here made every such page share the homepage's when linked on
  // Facebook/Zalo/LinkedIn. Left out, Next fills them in from each page's own
  // title/description. `url: './'` resolves to each page's own path, like the
  // canonical above. No image is set yet because the site has no 1200x630
  // asset and the portrait hero photos crop badly in a share card.
  openGraph: { ...sharedOpenGraph, url: './' },
  twitter: {
    card: 'summary',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={nunito.variable}>
      <body className="font-body antialiased">
        <LanguageProvider>
          <Navbar />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer buildYear={new Date().getFullYear()} />
          <FaqWidget />
          <AnnouncementPopup />
        </LanguageProvider>
        <Analytics />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JGG7PR9X45"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-JGG7PR9X45');`}
        </Script>
      </body>
    </html>
  );
}
