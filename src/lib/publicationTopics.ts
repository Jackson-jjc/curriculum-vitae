import type { Publication } from '@/types/publication';

export type PublicationTopicLabels = Record<'benchmarks' | 'visual-computing' | 'heritage' | 'other', string>;

export function groupPublications(papers: Publication[], labels: PublicationTopicLabels) {
  const groups = Object.entries(labels).map(([id, title]) => ({ id, title, papers: [] as Publication[] }));
  const byId = new Map(groups.map(group => [group.id, group.papers]));
  const other = byId.get('other')!;
  for (const paper of papers) {
    const group = byId.get(paper.topic ?? 'other') ?? other;
    group.push(paper);
  }
  return groups.filter(group => group.papers.length > 0);
}
