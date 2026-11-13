'use client';

import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import styles from './AboutFolio.module.css';

const assetRoot = process.env.NEXT_PUBLIC_BASE_PATH || '';
const portrait = assetRoot + '/portfolio/portrait.webp?pose=writing';
const motion = assetRoot + '/portfolio/studio.webm?pose=listening';

export default function AboutFrontispiece({ zh }: { zh: boolean }) {
  const [allowsMotion, setAllowsMotion] = useState(false);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAllowsMotion(!query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  return (
    <header className={styles.hero}>
      <div className={styles.intro}>
        <h1 lang="en">Jiajun<br /><em>Chen</em></h1>
        <p>{zh ? '我在南安普顿大学研究人机交互与数字文化遗产。' : 'I study human–computer interaction and digital cultural heritage at the University of Southampton.'}</p>
        <a href="#biography"><ArrowDown size={17} aria-hidden="true" />{zh ? '关于我' : 'About me'}</a>
      </div>
      <div className={styles.group}>
        <Image src={portrait} width={900} height={900} priority
          alt={zh ? 'Jiajun Chen 与中国文人、欧洲学者共用数位板、电子书和手机的想象群像。' : 'An imagined studio portrait of Jiajun Chen and Chinese and European scholars using a pen tablet, e-readers and a phone.'} />
        {allowsMotion && <video autoPlay muted playsInline loop disablePictureInPicture aria-hidden="true"
          width={900} height={900} poster={portrait} src={motion} />}
      </div>
    </header>
  );
}
