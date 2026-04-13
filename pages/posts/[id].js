import Head from 'next/head';
import Layout from '../../components/layout';
import { getAllPostIds, getPostData } from '../../lib/posts';
import Date from '../../components/date';
import utilStyles from '../../styles/utils.module.css';
import SEO from '../../components/seo';

      const siteUrl = "https://tudominio.com";
        export default function Post({ postData }) {
         return (
           <Layout>
                <SEO
         title={`${postData.title} | Miki`}
          description={postData.description}
         url={`https://tudominio.com/posts/${postData.id}`}
          image={postData.coverImage}
          type="article"
        />

        <Head>
         <script
           type="application/ld+json"
            dangerouslySetInnerHTML={{
             __html: JSON.stringify({
                "@context": "https://schema.org",
               "@type": "BlogPosting",
               headline: postData.title,
               datePublished: postData.date,
               description: postData.description,
              }),
            }}
          />
        </Head>
      <article>
        <header>
          <h1 className={utilStyles.headingXl}>
            {postData.title}
          </h1>

          <time dateTime={postData.date}>
            <Date dateString={postData.date} />
          </time>
        </header>

        <section
          dangerouslySetInnerHTML={{
            __html: postData.contentHtml,
          }}
        />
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