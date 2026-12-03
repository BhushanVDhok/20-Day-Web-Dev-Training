import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import './globals.css'

export const metadata: Metadata = {
  title: 'Day 06 – Next.js App Router',
  description: 'Multi-route employee portal with shared layout',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <header className="header">
            <div className="header-inner">
              <h1 className="header-title">Employee Portal</h1>
              <p className="header-subtitle">Day 06 – Next.js App Router</p>
              <Navbar />
            </div>
          </header>

          <main className="main">{children}</main>

          <footer className="footer">
            20-Day Web Development Training · Day 06 (Next.js App Router)
          </footer>
        </div>
      </body>
    </html>
  )
}
