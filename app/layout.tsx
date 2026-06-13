import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Candidate GitHub Scanner — Spot Red Flags Before You Hire',
  description: 'Automated analysis of candidate GitHub profiles for code quality, contribution patterns, and potential issues. Built for engineering managers and recruiters.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="54263bdd-eed8-4e0a-86ed-0d7bba7436f7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
