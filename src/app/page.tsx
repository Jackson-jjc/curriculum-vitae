import Cover from '@/components/home/Cover';
import { getConfig } from '@/lib/config';
import { getRuntimeI18nConfig } from '@/lib/i18n/config';

export default function Home() {
  const config = getConfig();
  return <Cover i18n={getRuntimeI18nConfig(config.i18n)} />;
}
