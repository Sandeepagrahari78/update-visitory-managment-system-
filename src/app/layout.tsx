import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VMS SaaS Platform',
  description: 'Multi-Tenant Visitor Management System for Enterprise, Hospital, and College',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
