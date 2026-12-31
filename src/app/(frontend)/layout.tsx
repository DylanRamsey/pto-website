import React from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import { Elms_Sans, Poppins, Roboto } from 'next/font/google'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { getNavigation, getSiteSettings } from '@/lib/site'
import './styles.css'

const elmsSans = Elms_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-elms-sans',
})
const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto-family',
})
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-poppins-family',
})

const serverURL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(serverURL),
  title: {
    default: 'Fruitville PTO',
    template: '%s · Fruitville PTO',
  },
  description: 'Events, news, volunteering and fundraisers from the Fruitville Elementary PTO.',
}

// Header/footer read Payload globals: re-check for admin edits every minute.
export const revalidate = 60

// Only set in Production, so staging and local dev stay out of the reports.
// Loaded here (not in the root of app/) so the Payload admin isn't tracked.
const gaId = process.env.NEXT_PUBLIC_GA_ID

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [settings, navigation] = await Promise.all([getSiteSettings(), getNavigation()])
  const joinUrl = settings.joinUrl || '/join'

  return (
    <html lang="en" className={`${elmsSans.variable} ${roboto.variable} ${poppins.variable}`}>
      <body className="bg-white font-sans text-black antialiased">
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        <Header links={navigation.headerLinks ?? []} joinUrl={joinUrl} />
        <main>{children}</main>
        <Footer
          links={navigation.footerLinks ?? []}
          joinUrl={joinUrl}
          footerText={settings.footerText}
          facebookUrl={settings.facebookUrl}
          instagramUrl={settings.instagramUrl}
        />
      </body>
    </html>
  )
}
