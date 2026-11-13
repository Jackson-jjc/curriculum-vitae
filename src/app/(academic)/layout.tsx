import './academic.css';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { getConfig, type SiteConfig } from '@/lib/config';
import { getRuntimeI18nConfig } from '@/lib/i18n/config';
function buildLocalizedConfigMaps(
  locales: string[]
): {
  navigationByLocale: Record<string, SiteConfig['navigation']>;
  siteTitleByLocale: Record<string, string>;
  lastUpdatedByLocale: Record<string, string | undefined>;
} {
  const navigationByLocale: Record<string, SiteConfig['navigation']> = {};
  const siteTitleByLocale: Record<string, string> = {};
  const lastUpdatedByLocale: Record<string, string | undefined> = {};

  for (const locale of locales) {
    const localizedConfig = getConfig(locale);
    navigationByLocale[locale] = localizedConfig.navigation;
    siteTitleByLocale[locale] = localizedConfig.site.title;
    lastUpdatedByLocale[locale] = localizedConfig.site.last_updated;
  }

  return {
    navigationByLocale,
    siteTitleByLocale,
    lastUpdatedByLocale,
  };
}

export default function AcademicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = getConfig();
  const runtimeI18n = getRuntimeI18nConfig(config.i18n);
  const targetLocales = runtimeI18n.enabled ? runtimeI18n.locales : [runtimeI18n.defaultLocale];

  const {
    navigationByLocale,
    siteTitleByLocale,
    lastUpdatedByLocale,
  } = buildLocalizedConfigMaps(targetLocales);

  return (
    <div className="academic">
      <Navigation
        items={config.navigation}
        siteTitle={config.site.title}
        enableOnePageMode={config.features.enable_one_page_mode}
        i18n={runtimeI18n}
        itemsByLocale={navigationByLocale}
        siteTitleByLocale={siteTitleByLocale}
      />
      <main className="min-h-screen pt-16 lg:pt-20">
        {children}
      </main>
      <Footer
        lastUpdated={config.site.last_updated}
        lastUpdatedByLocale={lastUpdatedByLocale}
        defaultLocale={runtimeI18n.defaultLocale}
      />
    </div>
  );
}
