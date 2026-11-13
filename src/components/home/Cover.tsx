'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import DeskPortrait from './DeskPortrait';
import LanguageToggle from '@/components/ui/LanguageToggle';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { I18nRuntimeConfig } from '@/types/i18n';
import styles from '@/app/cover.module.css';

export default function Cover({ i18n }: { i18n: I18nRuntimeConfig }) {
  const zh = useLocaleStore(state => state.locale === 'zh');
  return (
    <main className={styles.cover}>
      <header className={styles.masthead}>
        <div className={styles.brand}><span className="folio-seal" aria-hidden="true">JC</span>{zh ? '个人简历' : 'Curriculum Vitae'}</div>
        <div className={styles.controls}>
          <span className={styles.geography}>{zh ? '中国' : 'China'} <i aria-hidden="true">↔</i> {zh ? '英国' : 'United Kingdom'}</span>
          <LanguageToggle i18n={i18n} />
        </div>
      </header>
      <section className={styles.spread} aria-labelledby="cover-name">
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span aria-hidden="true" />{zh ? '学术主页' : 'Academic portfolio'}</p>
          <h1 id="cover-name" lang="en">Jiajun <em>Chen</em></h1>
          <p className={styles.role}>{zh ? '计算机科学博士研究生' : 'PhD researcher in computer science'}<br />{zh ? '南安普顿大学' : 'University of Southampton'}</p>
          <Link className={styles.enter} href="/about/">{zh ? '关于我' : 'About me'}<ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <figure className={styles.plate}>
          <DeskPortrait alt={zh ? '中国文士轻敲键盘，西方学者指向网点屏幕上的青绿色曲线。' : 'A Chinese scholar types while a Renaissance scholar points to a celadon curve on a halftone screen.'} />
          <figcaption><i aria-hidden="true" />{zh ? '同案' : 'At a shared desk'}</figcaption>
        </figure>
      </section>
      <footer className={styles.folio}>
        <span>{zh ? '研究方向' : 'Research interests'}</span>
        <p>{zh ? '人机交互' : 'Human–computer interaction'} <b>·</b> {zh ? '负责任的人工智能' : 'Responsible AI'} <b>·</b> {zh ? '数字文化遗产' : 'Digital cultural heritage'}</p>
      </footer>
    </main>
  );
}
