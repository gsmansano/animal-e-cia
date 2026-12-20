import type { Metadata, Viewport } from "next";
import { Barlow, Montserrat } from "next/font/google";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { CLINIC_INFO } from "@/constants/clinic-info";
import { SEO } from "@/constants/seo";
import { IMAGES } from "@/constants/images";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC_INFO.siteUrl),
  title: {
    default: SEO.title,
    template: SEO.titleTemplate,
  },
  description: SEO.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SEO.openGraph.title,
    description: SEO.openGraph.description,
    url: '/',
    siteName: CLINIC_INFO.name,
    locale: SEO.openGraph.locale,
    type: 'website',
    images: [
      {
        url: IMAGES.socialShare.src,
        width: IMAGES.socialShare.width,
        height: IMAGES.socialShare.height,
        alt: IMAGES.socialShare.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport: Viewport = {
  themeColor: SEO.themeColor,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${barlow.variable} ${montserrat.variable} h-full antialiased scroll-smooth scroll-pt-20 md:scroll-pt-28`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col font-sans text-slate-900 bg-slate-50">
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <LocalBusinessSchema />
        <Header />
        {children}
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
