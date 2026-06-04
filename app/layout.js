import './globals.css'
import { Providers } from './providers'
import Navbar from '@/components/site/navbar'
import Footer from '@/components/site/footer'

export const metadata = {
  metadataBase: new URL('https://nexplanit.com'),
  title: {
    default: 'Nexplan IT LLC | Enterprise IT Solutions & AI Program Governance',
    template: '%s | Nexplan IT LLC',
  },
  description:
    'Nexplan IT LLC is a global enterprise IT software, cloud infrastructure, and AI-driven program governance firm. We deliver B2B software consulting, DevSecOps pipelines, multi-cloud disaster recovery, and PMP compliant agile project management tools.',
  keywords: [
    'Enterprise IT solutions',
    'B2B software consulting',
    'Corporate software engineering firm',
    'IT service infrastructure vendor',
    'PMP compliant Kanban board',
    'Enterprise project management lifecycle automation',
    'Agile PMP software tools',
    'AI automated program governance',
    'Automated network drift detection',
    'Real-time infrastructure configuration monitoring',
    'Network state compliance software',
    'Enterprise cross-cloud replication platform',
    'Multi-cloud disaster recovery software',
    'Zero downtime cloud migration online tools',
    'Live database replication AWS Azure GCP',
  ],
  authors: [{ name: 'Nexplan IT LLC' }],
  creator: 'Nexplan IT LLC',
  publisher: 'Nexplan IT LLC',
  alternates: {
    canonical: 'https://nexplanit.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nexplanit.com',
    siteName: 'Nexplan IT LLC',
    title: 'Nexplan IT LLC | Enterprise IT Solutions & AI Program Governance',
    description:
      'Global enterprise IT software, cloud infrastructure, and AI-driven program governance. Home of NexPlan, Network Drift, and the Enterprise Cross-Cloud Replication Platform.',
    images: [
      {
        url: 'https://images.pexels.com/photos/17489163/pexels-photo-17489163.jpeg',
        width: 1200,
        height: 630,
        alt: 'Nexplan IT LLC enterprise data center and cloud infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexplan IT LLC | Enterprise IT Solutions & AI Program Governance',
    description:
      'Enterprise IT software, cloud infrastructure, and AI-driven program governance. NexPlan, Network Drift, and Cross-Cloud Replication.',
    images: ['https://images.pexels.com/photos/17489163/pexels-photo-17489163.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="bg-slate-950 text-slate-200 antialiased">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
