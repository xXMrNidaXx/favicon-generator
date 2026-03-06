import './globals.css'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Favicon Generator | Free Favicon Creator',
  description: 'Generate all favicon sizes from one image. ICO, PNG, Apple Touch Icon. Free, instant, no signup.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
