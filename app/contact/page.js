import ContactForm from '@/components/site/contact-form'

export const metadata = {
  title: 'Contact Nexplan IT LLC | Enterprise IT Solutions & Consulting',
  description:
    'Contact Nexplan IT LLC for enterprise IT solutions, B2B software consulting, cloud optimization, and AI-driven program governance. Reach our team at info@nexplanit.com.',
  alternates: { canonical: 'https://nexplanit.com/contact' },
}

export default function ContactPage() {
  return (
    <div className="bg-white dark:bg-slate-950">
      <section className="relative pt-32 pb-12">
        <div className="absolute inset-0 -z-10 grid-bg opacity-60" />
        <div className="container max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
            Talk to our Enterprise IT Solutions team
          </h1>
          <p className="mt-5 text-lg text-slate-600 dark:text-slate-300">
            Whether you need B2B software consulting, multi-cloud disaster recovery, or AI automated program governance, our architects are ready to help. Send your request and it will reach <strong className="font-semibold text-slate-900 dark:text-white">info@nexplanit.com</strong> directly.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container max-w-3xl">
          <ContactForm />
        </div>
      </section>
    </div>
  )
}
