import SEO from '../components/seo';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import { getSortedPostsData } from '../lib/posts';
import Link from 'next/link';
import Date from '../components/date';
import { siteUrl, defaultOGImage } from '../lib/config';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <SEO
        title={siteTitle}
        description="Blog de Next.js con ejemplos de pre-rendering, SSG, SSR y SEO técnico para desarrolladores."
        url={siteUrl}
        image={defaultOGImage}
      />

      <section className={utilStyles.headingMd}>
        <p>[Our Introduction]</p>
        <p>I'm going back to 505</p>
        <p>
          I always thought it would be bad And now I know it's true{' '}
          <a href="https://github.com/MiguelEstradaLopez">
            Miki's
          </a>
          .
        </p>
      </section>

      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}