import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Blog Post Cannibalization Fixer — Find & Fix Competing Posts',
  description: 'Scan your blog to identify posts competing for the same keywords. Get actionable consolidation and differentiation strategies to boost your SEO.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3fafeba8-c6f0-4c71-8b20-8d236835002a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
