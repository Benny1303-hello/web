'use client';

import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { useLanguage } from '@/context/LanguageContext';

export default function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        crumb={t('pages.notFound.crumb')}
        eyebrow="404"
        title={t('pages.notFound.title')}
        description={t('pages.notFound.description')}
      />
      <section className="bg-white py-20">
        <div className="container-page flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-500 to-cyan-400 px-7 py-3 text-sm font-semibold text-navy-950 shadow-glow transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            {t('common.home')}
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-ink-900 ring-1 ring-black/10 transition-colors hover:text-brand-600"
          >
            {t('common.contactNow')}
          </Link>
        </div>
      </section>
    </>
  );
}
