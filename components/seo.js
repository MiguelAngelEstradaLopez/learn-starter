import Head from 'next/head';
import { siteUrl, defaultOGImage } from '../lib/config';

const defaultMeta = {
  title: 'Miki Blog',
  description: 'Blog sobre Next.js, SEO y desarrollo web moderno',
  image: defaultOGImage,
  type: 'website',
};

function resolveUrl(value) {
  if (!value) return siteUrl;
  if (value.startsWith('http')) return value;
  return `${siteUrl}${value.startsWith('/') ? '' : '/'}${value}`;
}

export default function SEO({
  title,
  description,
  url,
  image,
  type = 'website',
}) {
  const meta = {
    title: title || defaultMeta.title,
    description: description || defaultMeta.description,
    image: image || defaultMeta.image,
    url: url || siteUrl,
    type,
  };

  return (
    <Head>
      <title>{meta.title}</title>

      <meta name="description" content={meta.description} />
      <link rel="canonical" href={resolveUrl(meta.url)} />

      <meta property="og:type" content={meta.type} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={resolveUrl(meta.url)} />
      <meta property="og:image" content={resolveUrl(meta.image)} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={resolveUrl(meta.image)} />
    </Head>
  );
}