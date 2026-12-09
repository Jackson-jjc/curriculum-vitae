import Cover from '@/components/home/Cover';
import { getConfig } from '@/lib/config';
import { getPageConfig } from '@/lib/content';
import { getRuntimeI18nConfig } from '@/lib/i18n/config';

export default function Home() {
  const config = getConfig();
  const i18n = getRuntimeI18nConfig(config.i18n);
  const researchInterests = Object.fromEntries(i18n.locales.map(locale => {
    const about = getPageConfig<{ profile?: { research_interests?: string[] } }>('about', locale);
    return [locale, about?.profile?.research_interests ?? []];
  }));
  return <Cover i18n={i18n} researchInterests={researchInterests} />;
}
