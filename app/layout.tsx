import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lyheng | Developer Portfolio',
  description: 'Software Engineering student at BELTEI International University, building real-world web applications.',
  metadataBase: new URL('https://lyhenglt.github.io'),
  alternates: { canonical: '/portfolio/' },
  openGraph: {
    type: 'website',
    url: '/portfolio/',
    title: 'Lyheng | Developer Portfolio',
    description: 'Full-stack projects with Vue, Go Fiber, Oracle DB and AI integration.',
    siteName: 'Lyheng',
  },
  twitter: {
    card: 'summary',
    title: 'Lyheng | Developer Portfolio',
    description: 'Full-stack projects with Vue, Go Fiber, Oracle DB and AI integration.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
