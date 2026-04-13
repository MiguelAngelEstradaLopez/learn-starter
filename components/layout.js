import Head from 'next/head';
import Image from 'next/image';
import styles from './layout.module.css';
import utilStyles from '../styles/utils.module.css';
import Link from 'next/link';

const name = 'Miki';
export const siteTitle = 'Miki Blog';

export default function Layout({ children, home }) {
  return (
    <div className={styles.container}>
      <Head>
        {/* SOLO cosas globales que NO cambian */}
        <link rel="icon" href="/img/pngwing.png" type="image/png" />
      </Head>

      <header className={styles.header}>
        {home ? (
          <>
            <Image
              priority
              src="/img/pngwing.png"
              className={utilStyles.borderCircle}
              height={144}
              width={144}
              alt="Foto de perfil de Miki"
            />
            <h1 className={utilStyles.heading2Xl}>{name}</h1>
          </>
        ) : (
          <>
            <Link href="/">
              <Image
                priority
                src="/img/pngwing.png"
                className={utilStyles.borderCircle}
                height={108}
                width={108}
                alt="Foto de perfil de Miki"
              />
            </Link>
            <h2 className={utilStyles.headingLg}>
              <Link href="/" className={utilStyles.colorInherit}>
                {name}
              </Link>
            </h2>
          </>
        )}
      </header>

      <main>{children}</main>

      {!home && (
        <div className={styles.backToHome}>
          <Link href="/">← Back to home</Link>
        </div>
      )}
    </div>
  );
}