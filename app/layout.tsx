import type { Metadata } from 'next';
import { Inter, Roboto_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
});

const siteUrl = 'https://istafamarshall.com';
const title = 'Istafa Anthony Marshall | Front-End Developer & Product Builder';
const description =
  'Istafa Anthony Marshall (Code By Istafa) is a front-end developer and product builder creating clean, responsive websites, app interfaces, and digital products for real businesses.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | Istafa Anthony Marshall',
  },
  description,
  keywords: [
    'Istafa Anthony Marshall',
    'Code By Istafa',
    'Front-End Developer',
    'Product Builder',
    'React Developer',
    'Next.js Developer',
    'Web Developer Portfolio',
  ],
  authors: [{ name: 'Istafa Anthony Marshall' }],
  creator: 'Istafa Anthony Marshall',
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Code By Istafa',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${robotoMono.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}