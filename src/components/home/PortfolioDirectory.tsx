import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import styles from './AboutFolio.module.css';

const sections = [
  { path: 'research', en: 'Research', zh: '研究',
    detail: 'How do you teach a robot arm to tie-dye cloth? See the project and our other experiments.',
    detailZh: '怎样教机械臂做扎染？看看我们做的夹染、拓印和其他实验。' },
  { path: 'publications', en: 'Publications', zh: '学术论文',
    detail: 'My papers on topics from time-series decomposition to documenting Chaoshan drawnwork.',
    detailZh: '从时间序列分解，到为潮汕抽纱作品记录出处，这里收录了我的学术论文。' },
  { path: 'awards', en: 'Awards', zh: '获奖与荣誉',
    detail: 'MeYou made the top 30 at the Google AI Vibe-a-thon. Meet the projects behind my awards.',
    detailZh: 'MeYou 在 Google AI Vibe-a-thon 入围前 30。这里还有其他获奖项目的来历。' },
  { path: 'cv', en: 'CV', zh: '个人简历',
    detail: 'I studied visual communication design in Guangzhou before starting my PhD in computer science at Southampton.',
    detailZh: '我在广州读视觉传达设计，后来到南安普顿攻读计算机博士。这里可以下载我的完整简历。' },
];

export default function PortfolioDirectory({ zh }: { zh: boolean }) {
  return (
    <nav aria-labelledby="portfolio-directory" className={styles.directory}>
      <h2 id="portfolio-directory">{zh ? '学术档案' : 'Academic portfolio'}</h2>
      <div className={styles.cards}>
        {sections.map(section => <Link key={section.path} className={styles.card} href={'/' + section.path + '/'}
          aria-labelledby={'card-' + section.path} aria-describedby={'detail-' + section.path}>
          <Image width={768} height={512} src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/portfolio/${section.path}.webp`} alt="" />
          <div className={styles.caption}>
            <span className={styles.cardTitle} id={'card-' + section.path}>{zh ? section.zh : section.en}</span>
            <div className={styles.reveal}><div><p id={'detail-' + section.path}>{zh ? section.detailZh : section.detail}</p></div></div>
          </div>
          <ArrowUpRight className={styles.cardArrow} size={23} aria-hidden="true" />
        </Link>)}
      </div>
    </nav>
  );
}
