import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getConfig } from '@/lib/config';
import styles from './cover.module.css';

export default function Cover() {
  const { author } = getConfig();
  const art = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/shared-desk.webp`;

  return (
    <main className={styles.cover}>
      <header className={styles.masthead}>
        <div className={styles.brand}><span className={styles.seal} aria-hidden="true">集</span>Curriculum Vitae</div>
        <span className={styles.geography}>China <i aria-hidden="true">↔</i> United Kingdom</span>
      </header>
      <section className={styles.spread} aria-labelledby="cover-name">
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span aria-hidden="true" />Academic portfolio</p>
          <h1 id="cover-name">Jiajun <em>Chen</em></h1>
          <p className={styles.role}>{author.title}<br />{author.institution}</p>
          <Link className={styles.enter} href="/cv/">
            Enter CV <span lang="zh">进入简历</span><ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <figure className={styles.plate}>
          <div className={styles.mount}>
            <Image priority src={art} width={1536} height={1024} className={styles.art}
              alt="A Chinese literatus types on a laptop while a Renaissance scholar traces a network on its screen." />
            <span className={styles.signal} aria-hidden="true" />
          </div>
          <figcaption><span lang="zh">同案</span><i aria-hidden="true" />At a shared desk</figcaption>
        </figure>
      </section>
      <footer className={styles.folio}>
        <span>Research interests</span>
        <p>Human–computer interaction <b>·</b> Responsible AI <b>·</b> Digital cultural heritage</p>
      </footer>
    </main>
  );
}
