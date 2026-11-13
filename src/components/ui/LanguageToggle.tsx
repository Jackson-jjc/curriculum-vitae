'use client';

import { Languages } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { I18nRuntimeConfig } from '@/types/i18n';

export default function LanguageToggle({ i18n }: { i18n: I18nRuntimeConfig }) {
  const { locale, setLocale } = useLocaleStore();
  if (!i18n.enabled || !i18n.switcher || i18n.locales.length < 2) return null;
  const next = i18n.locales[(i18n.locales.indexOf(locale) + 1) % i18n.locales.length];
  return (
    <button type="button" className="folio-language" lang={next} onClick={() => setLocale(next)}>
      <Languages size={16} aria-hidden="true" />{i18n.labels[next] || next}
    </button>
  );
}
