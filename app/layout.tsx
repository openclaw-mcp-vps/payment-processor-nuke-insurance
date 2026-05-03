import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Payment Processor Nuke Insurance — Early Warning for Account Risks',
  description: 'Monitor payment processor account health and predict suspension risks before they happen. Real-time alerts for Stripe, PayPal, and Square accounts.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="70e406c7-6b4d-49d7-b2d0-bf2d33c3e13f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
