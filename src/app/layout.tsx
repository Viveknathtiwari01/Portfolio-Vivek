import type { Metadata } from 'next'
import './globals.css'
import Providers from '@/components/Providers'

export const metadata: Metadata = {
  metadataBase: new URL('https://vivek-portfolio.vercel.app'),
  title: 'Vivek Nath Tiwari - Full Stack Developer | AI/ML & Generative AI',
  description:
    'Full Stack Developer with 1+ year of professional experience building scalable web applications using React.js, TypeScript, Node.js, Python, FastAPI, and PostgreSQL. Experienced in LLMs, RAG pipelines, and OpenAI APIs.',
  keywords: [
    'Vivek Nath Tiwari',
    'Portfolio',
    'Full Stack Developer',
    'React.js',
    'TypeScript',
    'Node.js',
    'Python',
    'FastAPI',
    'PostgreSQL',
    'AI/ML',
    'Generative AI',
    'LLMs',
    'RAG',
    'OpenAI APIs',
    'RESTful APIs',
  ],
  authors: [{ name: 'Vivek Nath Tiwari' }],
  creator: 'Vivek Nath Tiwari',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vivek-portfolio.vercel.app/',
    title: 'Vivek Nath Tiwari - Full Stack Developer | AI/ML & Generative AI',
    description:
      'Full Stack Developer with 1+ year of professional experience building scalable web applications using React.js, TypeScript, Node.js, Python, FastAPI, and PostgreSQL. Experienced in LLMs, RAG pipelines, and OpenAI APIs.',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
        alt: 'Vivek Nath Tiwari Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vivek Nath Tiwari - Full Stack Developer | AI/ML & Generative AI',
    description:
      'Full Stack Developer with 1+ year of professional experience building scalable web applications using React.js, TypeScript, Node.js, Python, FastAPI, and PostgreSQL.',
    images: ['/logo.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}