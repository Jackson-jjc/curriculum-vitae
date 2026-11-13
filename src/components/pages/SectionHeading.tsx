import Image from 'next/image';
import styles from './SectionHeading.module.css';

const illustrations = {
  research: ['research', 430, 500],
  publications: ['publications', 397, 484],
  education: ['education', 402, 498],
  awards: ['awards', 433, 507],
} as const;

export default function SectionHeading({ slug, title, description }: { slug: keyof typeof illustrations; title: string; description?: string }) {
  const [name, width, height] = illustrations[slug];
  const path = (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/portfolio/details/' + name;
  return <header className={styles.spread} data-section={slug}>
    <div className={styles.portrait} aria-hidden="true">
      <Image src={path + '-figure.webp'} alt="" width={width} height={height} priority />
    </div>
    <div className={styles.type}>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
    <div className={styles.detail} aria-hidden="true">
      <Image src={path + '-object.webp'} alt="" width={300} height={220} />
    </div>
  </header>;
}

export function illustratedSection(slug: string): slug is keyof typeof illustrations {
  return Object.hasOwn(illustrations, slug);
}
