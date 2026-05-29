import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

import { AppProvider } from '@/lib/context'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'CS360.vip | Ecosistema Automotriz Premium',
  description:
    'Plataforma de concierge y asesoría automotriz premium. Tu ecosistema digital para la gestión integral de vehículos.',
  generator: 'CS360.vip',
  keywords: [
    'automotive',
    'concierge',
    'vehicle management',
    'Chile',
    'premium',
    'advisory',
  ],
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="dark bg-background">
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {/* 🔴 FIX CRÍTICO: GLOBAL CONTEXT */}
        <AppProvider>
          {children}
        </AppProvider>

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}