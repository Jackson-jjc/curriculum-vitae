import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import styles from './AboutFolio.module.css';

const sections = [
  { path: 'research', en: 'Research', zh: '研究' },
  { path: 'publications', en: 'Publications', zh: '学术论文' },
  { path: 'awards', en: 'Awards', zh: '获奖与荣誉' },
  { path: 'cv', en: 'CV', zh: '个人简历' },
];

export default function PortfolioDirectory({ zh }: { zh: boolean }) {
  return (
    <nav aria-labelledby="portfolio-directory" className={styles.directory}>
      <h2 id="portfolio-directory">{zh ? '学术档案' : 'Academic portfolio'}</h2>
      <div className={styles.cards}>
        {sections.map(section => <Link key={section.path} className={styles.card} href={'/' + section.path + '/'}>
          <Image width={768} height={512} src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/portfolio/${section.path}.webp`} alt="" />
          <span>{zh ? section.zh : section.en}</span><ArrowUpRight size={23} aria-hidden="true" />
        </Link>)}
      </div>
    </nav>
  );
}
