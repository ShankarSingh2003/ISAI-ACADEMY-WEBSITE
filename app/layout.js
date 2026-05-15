import './globals.css'
import { Inter, Orbitron } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron', weight: ['400','500','600','700','800','900'] })

export const metadata = {
  title: 'ISAI Academy — International Supernova AI Academy',
  description: 'World-class education in Coding, Robotics, AI, ML, Cybersecurity & Emerging Technologies — Class 3 to UG & PG. Patna, Bihar.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="bg-[#05060c] text-white antialiased selection:bg-cyan-400/30 selection:text-white">
        {children}
        <Toaster theme="dark" position="top-right" richColors />
      </body>
    </html>
  )
}
