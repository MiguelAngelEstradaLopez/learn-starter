import Head from 'next/head';
import Link from 'next/link';
import Layout, { siteTitle } from '../../components/layout';
import { getAllPostIds, getPostData } from '../../lib/posts';
import Date from '../../components/date';
import utilStyles from '../../styles/utils.module.css';
import SEO from '../../components/seo';
import { siteUrl, defaultOGImage } from '../../lib/config';

export default function Post({ postData }) {
  const postUrl = `${siteUrl}/posts/${postData.id}`;
  const postImage = postData.coverImage || defaultOGImage;

  return (
    <Layout>
      <SEO
        title={`${postData.title} | ${siteTitle}`}
        description={postData.description}
        url={postUrl}
        image={postImage}
        type="article"
      />

      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: postData.title,
              description: postData.description,
              datePublished: postData.date,
              author: {
                '@type': 'Person',
                name: postData.author || siteTitle,
              },
              image: postImage,
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': postUrl,
              },
            }),
          }}
        />
      </Head>

      <article>
        <header>
          <h1 className={utilStyles.headingXl}>{postData.title}</h1>
          <time dateTime={postData.date}>
            <Date dateString={postData.date} />
          </time>
        </header>

        <section
          dangerouslySetInnerHTML={{
            __html: postData.contentHtml,
          }}
        />

        <aside className={utilStyles.padding1px}>
          <h2>Enlaces relacionados</h2>
          <ul>
            {postData.id !== 'pre-rendering' && (
              <li>
                <Link href="/posts/pre-rendering">
                  Ver también: Static Generation vs SSR en Next.js
                </Link>
              </li>
            )}
            {postData.id !== 'ssg-ssr' && (
              <li>
                <Link href="/posts/ssg-ssr">
                  Ver también: Cuándo usar Static Generation vs Server-side Rendering
                </Link>
              </li>
            )}
          </ul>
        </aside>
      </article>
    </Layout>
  );
}

export async function getStaticPaths() {
  const paths = getAllPostIds();
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.id);

  return {
    props: {
      postData,
    },
  };
}
