'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import styles from './DeskPortrait.module.css';

const assets = process.env.NEXT_PUBLIC_BASE_PATH || '';
// Bounds are in the original painting's 1536 × 1024 coordinate system.
const gestures = [
  { name: 'literatus-blink', x: 648, y: 318, width: 122, height: 62, frames: 7, animation: styles.literatus },
  { name: 'scholar-blink', x: 835, y: 225, width: 160, height: 105, frames: 7, animation: styles.scholar },
  { name: 'key-pivot', x: 365, y: 741, width: 746, height: 275, frames: 13, animation: styles.typing },
  { name: 'stylus-point', x: 686, y: 532, width: 554, height: 267, frames: 13, animation: styles.pointing },
];

export default function DeskPortrait({ alt }: { alt: string }) {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [paused, setPaused] = useState(false);
  const chinese = useLocaleStore((state) => state.locale === 'zh');

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionAllowed(!preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  const label = paused
    ? (chinese ? '播放人物动画' : 'Play portrait animation')
    : (chinese ? '暂停人物动画' : 'Pause portrait animation');

  return (
    <div className={styles.portrait} data-paused={paused}>
      <Image src={`${assets}/printed-desk.webp`} priority width={1536} height={1024}
        className={styles.painting} alt={alt} />
      {motionAllowed && <>
        <svg className={styles.motion} viewBox="0 0 1536 1024" aria-hidden="true" focusable="false">
          {gestures.map(({ name, x, y, width, height, frames, animation }) => (
            <svg key={name} x={x} y={y} width={width} height={height} overflow="hidden">
              <image href={`${assets}/desk-motion/${name}.webp`} width={width * frames} height={height}
                className={animation} style={{ '--travel': `${(1 - frames) * width}px` } as CSSProperties} />
            </svg>
          ))}
        </svg>
        <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)}
          aria-label={label} title={label}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      </>}
      <Image src={`${assets}/desk-motion/scholar-headphones.webp`} priority width={710} height={544}
        className={styles.headphones} alt="" />
    </div>
  );
}
