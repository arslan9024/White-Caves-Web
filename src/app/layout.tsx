import type { Metadata } from "next";
import { SITE_URL } from "@/lib/siteUrl";
import { Inter, Outfit } from "next/font/google";
import { ThemeProvider } from "../components/Theme";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { CurrencyProvider } from "@/components/CurrencyUnitBar/CurrencyContext";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "White Caves Real Estate | Luxury Properties Dubai",
  description: "Discover premier luxury real estate, off-plan projects, and high-yield investment properties in Dubai with White Caves Real Estate LLC.",
  keywords: ["Dubai Real Estate", "White Caves", "Luxury Villas Dubai", "Offplan Dubai", "Palm Jumeirah", "Downtown Dubai"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "White Caves Real Estate LLC | Dubai",
    description: "Discover premier luxury real estate, off-plan projects, and high-yield investment properties in Dubai.",
    url: SITE_URL,
    siteName: "White Caves Real Estate",
    images: [
      {
        url: "/images/dubai-skyline.jpg",
        width: 1200,
        height: 630,
        alt: "White Caves Luxury Real Estate Dubai",
      },
    ],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "White Caves Real Estate | Luxury Properties Dubai",
    description: "Discover premier luxury real estate, off-plan projects, and high-yield investment properties in Dubai.",
    images: ["/images/dubai-skyline.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/company-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://server.whitecaves.com" />
        <link rel="dns-prefetch" href="https://server.whitecaves.com" />
        {/* Migrate stale localStorage key so old "dark" value never overrides light default */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var old=localStorage.getItem('theme');if(old){localStorage.setItem('wc-theme',old);localStorage.removeItem('theme');}if(!localStorage.getItem('wc-theme')){localStorage.setItem('wc-theme','light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
        <ThemeProvider attribute="class" defaultTheme="light" storageKey="wc-theme" disableTransitionOnChange={false}>
          <LocaleProvider>
            <CurrencyProvider>
              <OrganizationJsonLd />
              {children}
            </CurrencyProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
