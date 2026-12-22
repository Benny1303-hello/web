import { notFound } from 'next/navigation';
import ProductDetailContent from './ProductDetailContent';
import productsCatalog from '@/lib/productsCatalog.json';
import { findProduct, findGroup } from '@/lib/products';
import { site } from '@/lib/content';
import { sharedOpenGraph } from '@/lib/openGraph';

const SITE_URL = site.url;

function buildProductJsonLd(product, groupKey, slug) {
  // No `offers`/price: this is a B2B contact-for-quote catalog with no public
  // pricing anywhere on the site, so declaring one would be fabricated data.
  return {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    sku: product.part_number,
    description: product.overview || product.name,
    category: product.category_label,
    // EATON and Microsoft entries carry an explicit `brand`; the original APC
    // import never set one, so a missing brand means APC.
    brand: { '@type': 'Brand', name: product.brand || 'APC' },
    url: `${SITE_URL}/products/${groupKey}/${slug}`,
    ...(Array.isArray(product.images) && product.images.length > 0
      ? { image: product.images.map((src) => `${SITE_URL}${src}`) }
      : {}),
  };
}

export function generateStaticParams() {
  return productsCatalog.products.map((p) => ({ group: p.group, slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { group: groupKey, slug } = await params;
  const product = findProduct(groupKey, slug);
  if (!product) return {};

  const title = `${product.name} (${product.part_number})`;
  const description = product.overview || product.name;
  const images = Array.isArray(product.images) && product.images.length > 0 ? [product.images[0]] : undefined;

  // Set explicitly to add the product photo. This replaces the root layout's
  // openGraph whole (metadata merges shallowly), so the shared fields have to
  // be spread back in and the url set again.
  return {
    title,
    description,
    openGraph: {
      ...sharedOpenGraph,
      title,
      description,
      url: `${SITE_URL}/products/${groupKey}/${slug}`,
      images,
    },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
  };
}

export default async function ProductDetailPage({ params }) {
  const { group: groupKey, slug } = await params;
  const product = findProduct(groupKey, slug);
  if (!product) notFound();
  const group = findGroup(groupKey);
  if (!group) notFound();

  const jsonLd = buildProductJsonLd(product, groupKey, slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Keyed by slug so React remounts on a different product instead of
          reconciling into the same instance. ProductDetailContent seeds
          `activeImage` with useState(images[0]), which only reads its initial
          value — navigating straight from one product to another inside this
          same [slug] segment would otherwise keep showing the previous
          product's photo above the new product's thumbnails. */}
      <ProductDetailContent key={`${groupKey}/${slug}`} product={product} group={group} />
    </>
  );
}
