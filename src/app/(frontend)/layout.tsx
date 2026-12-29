import React from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import './styles.css'

const serverURL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(serverURL),
  title: {
    default: 'Fruitville PTO',
    template: '%s · Fruitville PTO',
  },
  description: 'Events, news, volunteering and fundraisers from the Fruitville PTO.',
}

// Only set in Production, so staging and local dev stay out of the reports.
// Loaded here (not in the root of app/) so the Payload admin isn't tracked.
const gaId = process.env.NEXT_PUBLIC_GA_ID

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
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
        <main>{children}</main>
      </body>
    </html>
  )
}
