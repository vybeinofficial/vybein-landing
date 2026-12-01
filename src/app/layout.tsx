import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { buildGlobalJsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/site";

// Roboto matches the app's font (lib/res/styles/app_theme.dart).
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: true,
});

const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
const canonicalSite = SITE_URL.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(canonicalSite),
  title: {
    default: "Vybein | Discover Events. Join Activities.",
    template: "%s | Vybein",
  },
  description:
    "Discover concerts, sports events, and activities near you. Join premium experiences with Vybein.",
  openGraph: {
    title: "Vybein | Discover Events. Join Activities.",
    description:
      "Discover concerts, sports events, and activities near you. Join premium experiences with Vybein.",
    url: canonicalSite,
    siteName: "Vybein",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Vybein",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vybein | Discover Events. Join Activities.",
    description:
      "Discover concerts, sports events, and activities near you. Join premium experiences with Vybein.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: canonicalSite,
  },
  verification: {
    google: "ANJXHrtcne68uUanW0_ekN32itbjNXBtnY07_cC5WR8",
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <JsonLd id="vybein-global-schema" data={buildGlobalJsonLd()} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {GA4_MEASUREMENT_ID ? (
          <>
            {/* afterInteractive: do not block first paint / FCP with gtag.js */}
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${GA4_MEASUREMENT_ID}', {
                  send_page_view: true
                });
              `}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
