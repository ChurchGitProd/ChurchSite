import rawGlobalData from '../../content/global/index.json';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface NavSection {
  id: string;
  label: string;
  items: NavItem[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface GlobalSettings {
  siteName: string;
  siteTagline: string;
  logoIcon: string;
  logoImage?: string;
  footerDescription: string;
  copyrightText: string;
  topNavLinks: NavItem[];
  navSections: NavSection[];
  footerQuickLinksTitle: string;
  footerQuickLinks: FooterLink[];
  footerResourcesTitle: string;
  footerResources: FooterLink[];
  footerConnectTitle: string;
  footerConnect: FooterLink[];
  whatsappEnabled: boolean;
  whatsappNumber: string;
  whatsappPrefillMessage: string;
  zoomBubbleEnabled: boolean;
  zoomBubbleUrl: string;
  zoomBubbleLabel: string;
  helpBannerEnabled: boolean;
  helpBannerText: string;
  helpPhoneNumber: string;
  communityEnabled: boolean;
  communityTitle: string;
  communityDescription: string;
  communityButtonLabel: string;
  communityUrl: string;
  googleFormEnabled: boolean;
  googleFormTitle: string;
  googleFormDescription: string;
  googleFormUrl: string;
}

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  siteName: 'Jesus Loves Ministry',
  siteTagline: 'Digital Library',
  logoIcon: '📚',
  logoImage: '/Logo.png',
  footerDescription:
    'A meticulous, beautifully curated editorial platform dedicated purely to the preservation, study, and teaching of biblical texts.',
  copyrightText: 'All rights reserved.',
  topNavLinks: [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'lessons', label: 'Bible Study', href: '/lessons' },
    { id: 'videos', label: 'Bible Videos', href: '/videos' },
    { id: 'images', label: 'Gallery', href: '/images' },
    { id: 'devotions', label: 'Devotions', href: '/devotions' },
  ],
  navSections: [
    {
      id: 'connect',
      label: 'Connect Us',
      items: [
        { id: 'zoom-info', label: 'Connect Portal', href: '/zoom-info' },
        { id: 'about', label: 'About', href: '/about' },
        { id: 'contact', label: 'Contact Office', href: '/contact' },
      ],
    },
  ],
  footerQuickLinksTitle: 'Quick Links',
  footerQuickLinks: [
    { label: 'Bible Study', href: '/lessons' },
    { label: 'Bible Videos', href: '/videos' },
    { label: 'Gallery', href: '/images' },
    { label: 'Devotions', href: '/devotions' },
  ],
  footerResourcesTitle: 'Resources',
  footerResources: [
    { label: 'Digital Library (Books)', href: '/books' },
    { label: 'Gallery Archives', href: '/images' },
    { label: 'Video Archives', href: '/videos' },
  ],
  footerConnectTitle: 'Connect',
  footerConnect: [
    { label: 'Connect Portal', href: '/zoom-info' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Office', href: '/contact' },
  ],
  whatsappEnabled: true,
  whatsappNumber: '+91 8867768876',
  whatsappPrefillMessage: '',
  zoomBubbleEnabled: true,
  zoomBubbleUrl: '/zoom-info',
  zoomBubbleLabel: 'Connect Portal (Zoom)',
  helpBannerEnabled: true,
  helpBannerText: 'Need Help? Call',
  helpPhoneNumber: '+91 8867768876',
  communityEnabled: true,
  communityTitle: 'Join WhatsApp Community',
  communityDescription:
    'Become a member of our WhatsApp community to get informed about new updates.',
  communityButtonLabel: 'JOIN',
  communityUrl:
    'https://wa.me/918867768876?text=Hello%2C%20I%20would%20like%20to%20join%20the%20Jesus%20Loves%20Ministry%20WhatsApp%20community.',
  googleFormEnabled: true,
  googleFormTitle: 'Ministry Visitor & Connect Form',
  googleFormDescription:
    'Please fill out this quick one-time form to stay connected with Jesus Loves Ministry. Once submitted, it will automatically disappear.',
  googleFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSevF7N5c7n3Nxd0a00d8Ld1rNwXZ7b-PB-kL0-ZEl0wHquzcA/viewform?usp=header',
};

function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

function normalizeNavItem(item: unknown, fallbackId: string): NavItem | null {
  if (!item || typeof item !== 'object') return null;
  const raw = item as Record<string, unknown>;
  const label = isNonEmptyString(raw.label) ? raw.label.trim() : null;
  const href = isNonEmptyString(raw.href) ? raw.href.trim() : null;
  if (!label || !href) return null;
  const id = isNonEmptyString(raw.id) ? raw.id.trim() : fallbackId;
  return { id, label, href };
}

function normalizeFooterLink(item: unknown): FooterLink | null {
  if (!item || typeof item !== 'object') return null;
  const raw = item as Record<string, unknown>;
  const label = isNonEmptyString(raw.label) ? raw.label.trim() : null;
  const href = isNonEmptyString(raw.href) ? raw.href.trim() : null;
  if (!label || !href) return null;
  return { label, href };
}

export function normalizeGlobalSettings(raw: unknown): GlobalSettings {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_GLOBAL_SETTINGS;
  }

  const data = raw as Record<string, unknown>;

  const siteName = isNonEmptyString(data.siteName)
    ? data.siteName.trim()
    : DEFAULT_GLOBAL_SETTINGS.siteName;

  const siteTagline = isNonEmptyString(data.siteTagline)
    ? data.siteTagline.trim()
    : DEFAULT_GLOBAL_SETTINGS.siteTagline;

  const logoIcon = isNonEmptyString(data.logoIcon)
    ? data.logoIcon.trim()
    : DEFAULT_GLOBAL_SETTINGS.logoIcon;

  const logoImage = isNonEmptyString(data.logoImage)
    ? data.logoImage.trim()
    : DEFAULT_GLOBAL_SETTINGS.logoImage;

  const footerDescription = isNonEmptyString(data.footerDescription)
    ? data.footerDescription.trim()
    : DEFAULT_GLOBAL_SETTINGS.footerDescription;

  const copyrightText = isNonEmptyString(data.copyrightText)
    ? data.copyrightText.trim()
    : DEFAULT_GLOBAL_SETTINGS.copyrightText;

  // Normalize topNavLinks safely
  let topNavLinks: NavItem[] = [];
  if (Array.isArray(data.topNavLinks)) {
    topNavLinks = data.topNavLinks
      .map((item, idx) => normalizeNavItem(item, `nav-${idx}`))
      .filter((item): item is NavItem => item !== null);
  }
  if (topNavLinks.length === 0) {
    topNavLinks = DEFAULT_GLOBAL_SETTINGS.topNavLinks;
  }

  // Normalize navSections safely
  let navSections: NavSection[] = [];
  if (Array.isArray(data.navSections)) {
    navSections = data.navSections
      .map((sec, secIdx) => {
        if (!sec || typeof sec !== 'object') return null;
        const s = sec as Record<string, unknown>;
        const label = isNonEmptyString(s.label) ? s.label.trim() : null;
        if (!label) return null;
        const id = isNonEmptyString(s.id) ? s.id.trim() : `section-${secIdx}`;
        let items: NavItem[] = [];
        if (Array.isArray(s.items)) {
          items = s.items
            .map((item, itemIdx) => normalizeNavItem(item, `item-${secIdx}-${itemIdx}`))
            .filter((item): item is NavItem => item !== null);
        }
        return { id, label, items };
      })
      .filter((sec): sec is NavSection => sec !== null);
  }
  if (navSections.length === 0) {
    navSections = DEFAULT_GLOBAL_SETTINGS.navSections;
  }

  // Normalize footerQuickLinks safely
  let footerQuickLinks: FooterLink[] = [];
  if (Array.isArray(data.footerQuickLinks)) {
    footerQuickLinks = data.footerQuickLinks
      .map(normalizeFooterLink)
      .filter((link): link is FooterLink => link !== null);
  }
  if (footerQuickLinks.length === 0) {
    footerQuickLinks = DEFAULT_GLOBAL_SETTINGS.footerQuickLinks;
  }

  // Normalize footerResources safely
  let footerResources: FooterLink[] = [];
  if (Array.isArray(data.footerResources)) {
    footerResources = data.footerResources
      .map(normalizeFooterLink)
      .filter((link): link is FooterLink => link !== null);
  }
  if (footerResources.length === 0) {
    footerResources = DEFAULT_GLOBAL_SETTINGS.footerResources;
  }

  // Normalize footerConnect safely
  let footerConnect: FooterLink[] = [];
  if (Array.isArray(data.footerConnect)) {
    footerConnect = data.footerConnect
      .map(normalizeFooterLink)
      .filter((link): link is FooterLink => link !== null);
  }
  if (footerConnect.length === 0) {
    footerConnect = DEFAULT_GLOBAL_SETTINGS.footerConnect;
  }

  const footerQuickLinksTitle = isNonEmptyString(data.footerQuickLinksTitle)
    ? data.footerQuickLinksTitle.trim()
    : DEFAULT_GLOBAL_SETTINGS.footerQuickLinksTitle;

  const footerResourcesTitle = isNonEmptyString(data.footerResourcesTitle)
    ? data.footerResourcesTitle.trim()
    : DEFAULT_GLOBAL_SETTINGS.footerResourcesTitle;

  const footerConnectTitle = isNonEmptyString(data.footerConnectTitle)
    ? data.footerConnectTitle.trim()
    : DEFAULT_GLOBAL_SETTINGS.footerConnectTitle;

  const whatsappEnabled =
    typeof data.whatsappEnabled === 'boolean'
      ? data.whatsappEnabled
      : DEFAULT_GLOBAL_SETTINGS.whatsappEnabled;

  const whatsappNumber = isNonEmptyString(data.whatsappNumber)
    ? data.whatsappNumber.trim()
    : DEFAULT_GLOBAL_SETTINGS.whatsappNumber;

  const whatsappPrefillMessage =
    typeof data.whatsappPrefillMessage === 'string'
      ? data.whatsappPrefillMessage.trim()
      : DEFAULT_GLOBAL_SETTINGS.whatsappPrefillMessage;

  const zoomBubbleEnabled =
    typeof data.zoomBubbleEnabled === 'boolean'
      ? data.zoomBubbleEnabled
      : DEFAULT_GLOBAL_SETTINGS.zoomBubbleEnabled;

  const zoomBubbleUrl = isNonEmptyString(data.zoomBubbleUrl)
    ? data.zoomBubbleUrl.trim()
    : DEFAULT_GLOBAL_SETTINGS.zoomBubbleUrl;

  const zoomBubbleLabel = isNonEmptyString(data.zoomBubbleLabel)
    ? data.zoomBubbleLabel.trim()
    : DEFAULT_GLOBAL_SETTINGS.zoomBubbleLabel;

  const helpBannerEnabled =
    typeof data.helpBannerEnabled === 'boolean'
      ? data.helpBannerEnabled
      : DEFAULT_GLOBAL_SETTINGS.helpBannerEnabled;

  const helpBannerText = isNonEmptyString(data.helpBannerText)
    ? data.helpBannerText.trim()
    : DEFAULT_GLOBAL_SETTINGS.helpBannerText;

  const helpPhoneNumber = isNonEmptyString(data.helpPhoneNumber)
    ? data.helpPhoneNumber.trim()
    : DEFAULT_GLOBAL_SETTINGS.helpPhoneNumber;

  const communityEnabled =
    typeof data.communityEnabled === 'boolean'
      ? data.communityEnabled
      : DEFAULT_GLOBAL_SETTINGS.communityEnabled;

  const communityTitle = isNonEmptyString(data.communityTitle)
    ? data.communityTitle.trim()
    : DEFAULT_GLOBAL_SETTINGS.communityTitle;

  const communityDescription = isNonEmptyString(data.communityDescription)
    ? data.communityDescription.trim()
    : DEFAULT_GLOBAL_SETTINGS.communityDescription;

  const communityButtonLabel = isNonEmptyString(data.communityButtonLabel)
    ? data.communityButtonLabel.trim()
    : DEFAULT_GLOBAL_SETTINGS.communityButtonLabel;

  const communityUrl = isNonEmptyString(data.communityUrl)
    ? data.communityUrl.trim()
    : DEFAULT_GLOBAL_SETTINGS.communityUrl;

  const googleFormEnabled =
    typeof data.googleFormEnabled === 'boolean'
      ? data.googleFormEnabled
      : DEFAULT_GLOBAL_SETTINGS.googleFormEnabled;

  const googleFormTitle = isNonEmptyString(data.googleFormTitle)
    ? data.googleFormTitle.trim()
    : DEFAULT_GLOBAL_SETTINGS.googleFormTitle;

  const googleFormDescription = isNonEmptyString(data.googleFormDescription)
    ? data.googleFormDescription.trim()
    : DEFAULT_GLOBAL_SETTINGS.googleFormDescription;

  const googleFormUrl = isNonEmptyString(data.googleFormUrl)
    ? data.googleFormUrl.trim()
    : DEFAULT_GLOBAL_SETTINGS.googleFormUrl;

  return {
    siteName,
    siteTagline,
    logoIcon,
    logoImage,
    footerDescription,
    copyrightText,
    topNavLinks,
    navSections,
    footerQuickLinksTitle,
    footerQuickLinks,
    footerResourcesTitle,
    footerResources,
    footerConnectTitle,
    footerConnect,
    whatsappEnabled,
    whatsappNumber,
    whatsappPrefillMessage,
    zoomBubbleEnabled,
    zoomBubbleUrl,
    zoomBubbleLabel,
    helpBannerEnabled,
    helpBannerText,
    helpPhoneNumber,
    communityEnabled,
    communityTitle,
    communityDescription,
    communityButtonLabel,
    communityUrl,
    googleFormEnabled,
    googleFormTitle,
    googleFormDescription,
    googleFormUrl,
  };
}

export function buildWhatsAppChatUrl(phoneNumber: string, prefillMessage?: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  if (!digits) return 'https://wa.me/';
  const base = `https://wa.me/${digits}`;
  if (prefillMessage && prefillMessage.trim()) {
    return `${base}?text=${encodeURIComponent(prefillMessage.trim())}`;
  }
  return base;
}

export function buildTelHref(phoneNumber: string): string {
  const cleaned = phoneNumber.trim().replace(/(?!^\+)[^\d]/g, '');
  return cleaned ? `tel:${cleaned}` : '#';
}

export const globalSettings: GlobalSettings = normalizeGlobalSettings(rawGlobalData);

export const TOP_NAV_HOME: NavItem =
  globalSettings.topNavLinks.find((l) => l.id === 'home' || l.href === '/') ||
  DEFAULT_GLOBAL_SETTINGS.topNavLinks[0];

export const OTHER_TOP_NAV_LINKS: NavItem[] = globalSettings.topNavLinks.filter(
  (l) => l.id !== TOP_NAV_HOME.id && l.href !== TOP_NAV_HOME.href
);

export const NAV_SECTIONS: NavSection[] = globalSettings.navSections;
