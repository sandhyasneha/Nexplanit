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
  alternates: { canonical: 'https://nexplanit.com' },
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
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  category: 'technology',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Nexplan IT LLC',
  legalName: 'Nexplan IT LLC',
  url: 'https://nexplanit.com',
  logo: 'https://nexplanit.com/nexplanit-logo.png',
  email: 'info@nexplanit.com',
  description:
    'Global enterprise IT software, cloud infrastructure, and AI-driven program governance. Provider of NexPlan, Network Drift, and the Enterprise Cross-Cloud Replication Platform.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2518 Frontera Rd',
    addressLocality: 'McAllen',
    addressRegion: 'TX',
    postalCode: '78504',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'info@nexplanit.com',
    areaServed: 'Worldwide',
  },
  sameAs: [
    'https://x.com/Nexplanit_',
    'https://www.youtube.com/@Nexplanit',
    'https://www.facebook.com/profile.php?id=61590702537193',
    'https://www.instagram.com/nexplanit/',
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Nexplan IT LLC',
  url: 'https://nexplanit.com',
  publisher: { '@type': 'Organization', name: 'Nexplan IT LLC' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      </head>
      <body className="bg-white text-slate-900 antialiased transition-colors duration-300 dark:bg-slate-950 dark:text-slate-200">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
