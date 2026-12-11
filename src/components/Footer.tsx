import Link from 'next/link';
import { Phone, Link2 } from 'lucide-react';
import { buildTelHref } from '@/lib/navConfig';
import { getLiveGlobalSettings } from '@/lib/globalLive';
import WhatsAppIcon from '@/components/common/WhatsAppIcon';

export default async function Footer() {
  const settings = await getLiveGlobalSettings();

  const quickLinksTitle = settings.footerQuickLinksTitle || 'Quick Links';
  const quickLinks = settings.footerQuickLinks;
  const resourcesTitle = settings.footerResourcesTitle || 'Resources';
  const resources = settings.footerResources;
  const connectTitle = settings.footerConnectTitle || 'Connect';
  const connect = settings.footerConnect;

  const isExternalCommunityUrl = /^https?:\/\//i.test(settings.communityUrl);

  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-border">
      {/* Need Help? Call Banner */}
      {settings.helpBannerEnabled && settings.helpPhoneNumber && (
        <div className="bg-primary text-primary-foreground border-b border-tertiary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 text-center">
            <a
              href={buildTelHref(settings.helpPhoneNumber)}
              className="inline-flex flex-wrap items-center justify-center gap-2 font-heading text-base sm:text-lg font-semibold tracking-wide hover:text-tertiary transition-colors"
            >
              <Phone className="w-4 h-4 text-tertiary shrink-0" />
              <span>{settings.helpBannerText}</span>
              <span className="text-tertiary font-bold underline decoration-tertiary/60 underline-offset-4">
                {settings.helpPhoneNumber}
              </span>
            </a>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Brand + Join Community Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {settings.logoImage ? (
                  <div className="relative flex items-center">
                    <img
                      src={settings.logoImage}
                      alt={`${settings.siteName || 'Jesus Loves Ministry'} Logo`}
                      className="h-11 w-auto max-w-[140px] object-contain rounded-md bg-white/10 p-1"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shadow-md">
                    <span className="text-xl text-tertiary">{settings.logoIcon || '📚'}</span>
                  </div>
                )}
                <div>
                  <span className="block font-heading text-xl font-bold tracking-tight text-primary-foreground">
                    {settings.siteName || 'Jesus Loves Ministry'}
                  </span>
                  <span className="block text-[10px] tracking-widest text-secondary-foreground/80 uppercase font-sans -mt-1">
                    {settings.siteTagline || 'Digital Library'}
                  </span>
                </div>
              </div>
              <p className="text-xs text-secondary-foreground/80 leading-relaxed max-w-md">
                {settings.footerDescription}
              </p>
            </div>

            {settings.communityEnabled && settings.communityUrl && (
              <div className="rounded-2xl bg-primary/45 border border-tertiary/25 p-5 shadow-md max-w-sm text-center space-y-3">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-center text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-heading text-base font-bold text-tertiary">
                    {settings.communityTitle}
                  </h4>
                  <p className="text-xs text-secondary-foreground/85 leading-relaxed">
                    {settings.communityDescription}
                  </p>
                </div>
                <div className="pt-1">
                  {isExternalCommunityUrl ? (
                    <a
                      href={settings.communityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-sans font-bold text-xs tracking-wider uppercase shadow-sm transition-all hover:scale-105"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>{settings.communityButtonLabel}</span>
                    </a>
                  ) : (
                    <Link
                      href={settings.communityUrl}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-sans font-bold text-xs tracking-wider uppercase shadow-sm transition-all hover:scale-105"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>{settings.communityButtonLabel}</span>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Quick Links Column */}
            <div>
              <h4 className="text-sm font-heading font-bold text-tertiary mb-4 uppercase tracking-wider">
                {quickLinksTitle}
              </h4>
              <ul className="space-y-2 text-xs text-secondary-foreground/90">
                {quickLinks.map((item, idx) => (
                  <li key={idx}>
                    <Link href={item.href} className="hover:text-tertiary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h4 className="text-sm font-heading font-bold text-tertiary mb-4 uppercase tracking-wider">
                {resourcesTitle}
              </h4>
              <ul className="space-y-2 text-xs text-secondary-foreground/90">
                {resources.map((item, idx) => (
                  <li key={idx}>
                    <Link href={item.href} className="hover:text-tertiary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect Column */}
            <div>
              <h4 className="text-sm font-heading font-bold text-tertiary mb-4 uppercase tracking-wider">
                {connectTitle}
              </h4>
              <ul className="space-y-2 text-xs text-secondary-foreground/90">
                {connect.map((item, idx) => (
                  <li key={idx}>
                    <Link href={item.href} className="hover:text-tertiary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-secondary-foreground/20 text-center text-xs text-secondary-foreground/70">
          <p>
            &copy; {new Date().getFullYear()} {settings.siteName || 'Jesus Loves Ministry'}{' '}
            {settings.siteTagline || 'Digital Library'}.{' '}
            {settings.copyrightText || 'All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
