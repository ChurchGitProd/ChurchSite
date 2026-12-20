import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import { globalSettings } from "@/lib/navConfig";
import { getLiveGlobalSettings } from "@/lib/globalLive";
import { JsonLd, SITE_URL } from "@/components/common/JsonLd";
import WhatsAppFloatingButton from "@/components/common/WhatsAppFloatingButton";
import ZoomFloatingButton from "@/components/common/ZoomFloatingButton";
import OneTimeGoogleFormModal from "@/components/common/OneTimeGoogleFormModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const siteFullName = `${globalSettings.siteName || 'Jesus Loves Ministry'} ${globalSettings.siteTagline || 'Digital Library'}`;
const siteDescription = globalSettings.footerDescription || "Exploring the Sacred Texts with Scholarly Precision & Reverence";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://scripturadigitallibrary.netlify.app'),
  title: {
    default: siteFullName,
    template: `%s | ${siteFullName}`,
  },
  description: siteDescription,
  openGraph: {
    title: siteFullName,
    description: siteDescription,
    siteName: siteFullName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteFullName,
    description: siteDescription,
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png?v=2', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.png?v=2', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.ico?v=2' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: '/apple-touch-icon.png?v=2',
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#163B6C',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const liveSettings = await getLiveGlobalSettings();

  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans transition-colors duration-200`}>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${SITE_URL}/#org`,
                name: siteFullName,
                url: SITE_URL,
                description: siteDescription,
              },
              {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#site`,
                url: SITE_URL,
                name: siteFullName,
                description: siteDescription,
                publisher: { '@id': `${SITE_URL}/#org` },
              },
            ],
          }}
        />
        {children}
        <ZoomFloatingButton
          enabled={liveSettings.zoomBubbleEnabled}
          url={liveSettings.zoomBubbleUrl}
          label={liveSettings.zoomBubbleLabel}
        />
        <WhatsAppFloatingButton
          enabled={liveSettings.whatsappEnabled}
          phoneNumber={liveSettings.whatsappNumber}
          prefillMessage={liveSettings.whatsappPrefillMessage}
        />
        <OneTimeGoogleFormModal
          enabled={liveSettings.googleFormEnabled}
          title={liveSettings.googleFormTitle}
          description={liveSettings.googleFormDescription}
          formUrl={liveSettings.googleFormUrl}
        />
      </body>
    </html>
  );
}
