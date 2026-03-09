import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/nav/Navbar'
import Footer from '@/components/footer/Footer'
import Providers from './providers'

export const metadata: Metadata = {
  title: 'FabFoundry — AI-Powered Custom 3D Print Marketplace',
  description:
    'Describe anything. We\'ll fabricate it. AI-powered 3D printing shipped to your door. No CAD skills required.',
  keywords: ['3D printing', 'custom prints', 'AI 3D model', 'FabFoundry', 'UK 3D print'],
  openGraph: {
    title: 'FabFoundry — Describe it. We fabricate it.',
    description: 'AI-powered custom 3D printing. Type what you want, we print and ship it.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
