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
  const showCommunityCard = Boolean(settings.communityEnabled && settings.communityUrl);

  const navColumns = [
    { title: quickLinksTitle, links: quickLinks },
    { title: resourcesTitle, links: resources },
    { title: connectTitle, links: connect },
  ];

  return (
    <footer
      className="text-[#E2EAF4] border-t border-[#F3CF7A]/20"
      style={{
        background: 'linear-gradient(180deg, #163B6C 0%, #112E56 100%)',
      }}
    >
      {/* Need Help? Call Banner */}
      {settings.helpBannerEnabled && settings.helpPhoneNumber && (
        <div className="bg-[#0F2A4D] border-b border-[#F3CF7A]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-center">
            <a
              href={buildTelHref(settings.helpPhoneNumber)}
              className="group inline-flex flex-wrap items-center justify-center gap-2 font-heading text-sm sm:text-base font-semibold tracking-wide text-[#E2EAF4] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F3CF7A] shrink-0 transition-transform group-hover:scale-110" />
              <span>{settings.helpBannerText}</span>
              <span className="text-[#F3CF7A] group-hover:text-[#FBE3A3] font-bold underline decoration-[#F3CF7A]/60 underline-offset-4 transition-colors">
                {settings.helpPhoneNumber}
              </span>
            </a>
          </div>
        </div>
      )}

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Zone 1: Brand Identity */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              {settings.logoImage ? (
                <div className="relative flex items-center bg-white/95 rounded-lg px-2 py-1 shadow-sm shrink-0">
                  <img
                    src={settings.logoImage}
                    alt={`${settings.siteName || 'Jesus Loves Ministry'} Logo`}
                    className="h-9 w-auto max-w-[120px] object-contain"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-lg bg-[#0F2A4D] border border-[#F3CF7A]/30 flex items-center justify-center shadow-md shrink-0">
                  <span className="text-xl text-[#F3CF7A]">{settings.logoIcon || '📚'}</span>
                </div>
              )}
              <div className="min-w-0">
                <span className="block font-heading text-lg font-bold tracking-tight text-white leading-tight">
                  {settings.siteName || 'Jesus Loves Ministry'}
                </span>
                <span className="block text-[10px] tracking-[0.18em] text-[#F3CF7A] uppercase font-sans font-semibold mt-0.5">
                  {settings.siteTagline || 'Digital Library'}
                </span>
              </div>
            </div>
            <p className="text-xs text-[#C8D6E8] leading-relaxed">
              {settings.footerDescription}
            </p>
          </div>

          {/* Zone 2: Join WhatsApp Community Card */}
          {showCommunityCard && (
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#0F294D]/90 border border-[#F3CF7A]/25 p-5 shadow-lg text-center space-y-3">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#25D366]/15 border border-[#25D366]/45 flex items-center justify-center text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-heading text-base font-bold text-[#F3CF7A]">
                    {settings.communityTitle}
                  </h4>
                  <p className="text-xs text-[#D5E1F0] leading-relaxed max-w-xs mx-auto">
                    {settings.communityDescription}
                  </p>
                </div>
                <div className="pt-1">
                  {isExternalCommunityUrl ? (
                    <a
                      href={settings.communityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-sans font-bold text-xs tracking-wider uppercase shadow-sm ring-1 ring-white/15 transition-all hover:scale-105"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>{settings.communityButtonLabel}</span>
                    </a>
                  ) : (
                    <Link
                      href={settings.communityUrl}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-sans font-bold text-xs tracking-wider uppercase shadow-sm ring-1 ring-white/15 transition-all hover:scale-105"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>{settings.communityButtonLabel}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Zone 3: Navigation Columns */}
          <div
            className={`${
              showCommunityCard ? 'md:col-span-2 lg:col-span-5' : 'lg:col-span-9'
            } grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8`}
          >
            {navColumns.map((column) => (
              <div key={column.title}>
                <h4 className="text-xs font-heading font-bold text-[#F3CF7A] uppercase tracking-[0.14em] pb-2 mb-3.5 border-b border-[#F3CF7A]/20">
                  {column.title}
                </h4>
                <ul className="space-y-2.5 text-xs text-[#DCE6F3]">
                  {column.links.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={item.href}
                        className="hover:text-[#F3CF7A] transition-colors inline-block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#0D2342]/60 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-20 sm:pb-5 text-center text-xs text-[#B7C8DE]">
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
