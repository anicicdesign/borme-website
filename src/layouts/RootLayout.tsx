import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import React from 'react';
import { ScrollRestoration } from 'react-router';
import { CommerceStorefront } from '@godaddy/gd-commerce-storefront';
import '@godaddy/gd-commerce-storefront/styles.css';

import HomepageSameAsJsonLd from '@/components/HomepageSameAsJsonLd';
import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Site-wide <title> and <meta> live in the <Helmet> below. Individual pages can
 * override them by rendering their own <Helmet> — last-mounted wins.
 */
interface RootLayoutProps {
  children: ReactElement;
}

const commerceTheme = {
  '--commerce-accent': '#6B7C6E',
  '--commerce-accent-hover': '#4a5a4d',
  '--commerce-on-accent': '#ffffff',
  '--commerce-surface': '#F2EFE9',
  '--commerce-text': '#0A0A0A',
  '--commerce-radius': '0px',
} as React.CSSProperties;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      <Helmet>
        <title>Borme Studio</title>
        <meta name="description" content="Borme Studio — Objects for considered living." />
      </Helmet>
      <HomepageSameAsJsonLd />
      <ScrollRestoration />
      <CommerceStorefront theme={commerceTheme}>
        <Header />
        {children}
        <Footer />
      </CommerceStorefront>
    </Website>
  );
}
