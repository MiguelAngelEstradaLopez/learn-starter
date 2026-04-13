import Head from 'next/head';

const defaultMeta = {
  title: 'Miki Blog',
  description: 'Blog sobre Next.js, SEO y desarrollo web moderno',
  image: '/img/og-default.png',
  type: 'website',
};

const siteUrl = 'https://tudominio.com';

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

      {/* Canonical */}
      <link rel="canonical" href={meta.url} />

      {/* Open Graph */}
      <meta property="og:type" content={meta.type} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.url} />
      <meta property="og:image" content={`${siteUrl}${meta.image}`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}