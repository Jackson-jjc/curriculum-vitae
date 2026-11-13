'use client';

import ReactMarkdown from 'react-markdown';
import { ArrowUpRight } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { TextPageConfig } from '@/types/page';

interface TextPageProps {
  config: TextPageConfig;
  content: string;
  embedded?: boolean;
}

export default function TextPage({ config, content, embedded = false }: TextPageProps) {
  const zh = useLocaleStore(state => state.locale === 'zh');
  const sections = Array.from(content.matchAll(/^## (.+)$/gm), match => match[1].trim());
  const sectionId = (name: string) => 'cv-' + (sections.indexOf(name) + 1);
  return (
    <article className="cv-sheet">
      <header className="cv-heading">
        <div>
          <p className="folio-kicker">Jiajun Chen</p>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>
        {!embedded && <div className="cv-detail" aria-hidden="true" style={{ backgroundImage: `url("${process.env.NEXT_PUBLIC_BASE_PATH || ''}/printed-desk.webp")` }} />}
      </header>
      <div className="cv-columns">
        {sections.length > 0 && <aside><nav aria-label={zh ? '简历目录' : 'CV contents'}>
          <p className="folio-kicker">{zh ? '目录' : 'Contents'}</p>
          {sections.map(name => <a key={name} href={'#' + sectionId(name)}>{name}</a>)}
        </nav></aside>}
        <div className="cv-prose">
          <ReactMarkdown components={{
            h2: ({ children }) => <h2 id={sectionId(String(children))}>{children}</h2>,
            a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}{href?.endsWith('.docx') && <ArrowUpRight size={16} aria-hidden="true" />}</a>
          }}>{content}</ReactMarkdown>
        </div>
      </div>
    </article>
  );
}
