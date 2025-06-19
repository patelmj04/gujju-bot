import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gujju Bot',
  description: 'By~Mj',
  generator: 'Wecreate.__',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
