'use client';

import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import styles from './AboutFolio.module.css';

const assetRoot = process.env.NEXT_PUBLIC_BASE_PATH || '';
const portrait = assetRoot + '/portfolio/portrait.webp?pose=six-scholars';
const motion = assetRoot + '/portfolio/studio.webm?pose=six-original-method';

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
        <p>{zh
          ? '我是南安普顿大学的人机交互研究者。我结合视觉设计与机器学习开发 AI 工具，也研究人们在实际场景中如何使用它们。'
          : 'I’m a human–computer interaction researcher at the University of Southampton. I draw on visual design and machine learning to build AI tools and study how people use them.'}</p>
        <a href="#biography"><ArrowDown size={17} aria-hidden="true" />{zh ? '关于我' : 'About me'}</a>
      </div>
      <div className={styles.group}>
        <Image src={portrait} width={900} height={900} priority
          alt={zh ? '一位明代青年画师低头在数位板上描花纹，身旁的中西方人物拿着手机与电子书。' : 'A young Ming painter looks down as he traces a floral pattern on a tablet. Five Chinese and European companions gather around him with a phone and e-readers.'} />
        {allowsMotion && <video autoPlay muted playsInline loop disablePictureInPicture aria-hidden="true"
          width={900} height={900} poster={portrait} src={motion} />}
      </div>
    </header>
  );
}
