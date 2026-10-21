import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from '../dictionaries'
import Navbar from '@/components/Navbar'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'
import InteractiveDots from '@/components/InteractiveDots'
import { ArrowLeft, ArrowRight, MessageSquare } from 'lucide-react'

import JsonLd from '@/components/JsonLd'

interface PageProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  const isEs = lang === 'es'

  const title = isEs
    ? 'Contacto & Canales Directos — AyeApps'
    : 'Contact & Direct Channels — AyeApps'
  const description = isEs
    ? 'Ponte en contacto directo con el equipo de ingeniería de software de AyeApps por WhatsApp, Email o Redes Sociales.'
    : 'Direct contact with the AyeApps software engineering team via WhatsApp, Email, or Social Networks.'

  return {
    title,
    description,
    alternates: {
      canonical: `https://ayeapps.com/${lang}/contact`,
      languages: {
        es: 'https://ayeapps.com/es/contact',
        en: 'https://ayeapps.com/en/contact',
      },
    },
    openGraph: {
      title,
      description,
      url: `https://ayeapps.com/${lang}/contact`,
      siteName: 'AyeApps',
      locale: isEs ? 'es_MX' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@alberto24dev',
      site: '@ayeapps',
    },
  }
}

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'en' }]
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: lang === 'es' ? 'Inicio' : 'Home',
        item: `https://ayeapps.com/${lang}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: lang === 'es' ? 'Contacto' : 'Contact',
        item: `https://ayeapps.com/${lang}/contact`,
      },
    ],
  }

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: lang === 'es' ? 'Contacto con Ingeniería AyeApps' : 'AyeApps Engineering Contact',
    description: dict.contact.sub,
    url: `https://ayeapps.com/${lang}/contact`,
    mainEntity: {
      '@id': 'https://ayeapps.com/#organization',
    },
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={contactSchema} />
      <Navbar dict={dict} lang={lang} />
      <main id="main">
        {/* ─── Page Hero Header (Full-Screen + Interactive Canvas) ─── */}
        <section
          aria-labelledby="contact-hero-heading"
          className="relative min-h-screen min-h-[100dvh] flex flex-col justify-center overflow-hidden px-4 sm:px-6 pt-24 pb-12 bg-[var(--surface)] border-b border-[var(--border)]"
        >
          {/* Interactive Dot Grid Background with Amber Sweep & Cursor Illumination */}
          <InteractiveDots />

          {/* Cyber-Amber Accent Line */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-[38%] w-[24vw] h-[1.5px] pointer-events-none overflow-hidden"
          >
            <div className="hero-line-draw w-full h-full bg-[var(--accent-amber)]" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto w-full">
            <ScrollReveal>
              <Link
                href={`/${lang}`}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--accent-amber)] transition-colors mb-6 group w-fit"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span>{lang === 'es' ? 'Volver al Inicio' : 'Back to Home'}</span>
              </Link>

              <div className="max-w-4xl">
                {/* Geo Badge with Pulse */}
                <div className="geo-badge mb-6 w-fit">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] rounded-xs border border-[var(--border-strong)] bg-[var(--surface-raised)] text-[var(--foreground)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)] animate-ping" />
                    {dict.contact.badge}
                  </span>
                </div>

                {/* Main Display Headline */}
                <h1
                  id="contact-hero-heading"
                  className="text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--foreground)] mb-6"
                  style={{ textWrap: 'balance' } as React.CSSProperties}
                >
                  {dict.contact.title}
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-lg md:text-xl text-[var(--muted)] leading-relaxed max-w-3xl mb-8 sm:mb-10">
                  {dict.contact.sub}
                </p>

                {/* Action Navigation Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10 sm:mb-12">
                  <a
                    href="#contact"
                    className="btn-press inline-flex items-center justify-center gap-3
                      bg-[var(--foreground)] hover:bg-[var(--accent-amber)]
                      text-[var(--foreground-inv)] hover:text-black font-semibold
                      px-8 py-4 text-xs uppercase tracking-[0.14em] shadow-sm rounded-xs transition-colors"
                  >
                    <span>{lang === 'es' ? 'Escribir mensaje' : 'Write a message'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="https://wa.me/524421071561"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center justify-center gap-2
                      border border-[var(--border-strong)] hover:border-[var(--accent-amber-border)]
                      bg-[var(--surface-raised)] hover:bg-[var(--surface-alt)]
                      text-[var(--foreground)] font-medium
                      px-7 py-4 text-xs uppercase tracking-[0.14em] rounded-xs transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[var(--accent-amber)]" />
                    <span>{lang === 'es' ? 'WhatsApp directo' : 'Direct WhatsApp'}</span>
                  </a>
                </div>

                {/* Proof Points Grid Bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-[var(--border)]">
                  <div className="flex flex-col space-y-1">
                    <span className="text-2xl sm:text-3xl font-bold font-mono text-[var(--foreground)] tracking-tight">
                      &lt; 24h
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[var(--muted)]">
                      {lang === 'es' ? 'Tiempo de Respuesta' : 'Response Time'}
                    </span>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <span className="text-2xl sm:text-3xl font-bold font-mono text-[var(--foreground)] tracking-tight">
                      {lang === 'es' ? '1 a 1' : '1 on 1'}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[var(--muted)]">
                      {lang === 'es' ? 'Trato con Ingenieros' : 'Direct with Engineers'}
                    </span>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <span className="text-2xl sm:text-3xl font-bold font-mono text-[var(--foreground)] tracking-tight">
                      ES / EN
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[var(--muted)]">
                      {lang === 'es' ? 'Atención Bilingüe' : 'Bilingual Support'}
                    </span>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <span className="text-2xl sm:text-3xl font-bold font-mono text-[var(--foreground)] tracking-tight">
                      QRO · MX
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[var(--muted)]">
                      {lang === 'es' ? 'Remoto a Todo el Mundo' : 'Remote Worldwide'}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ─── Contact Interactive Card Section ──────── */}
        <ContactSection dict={dict} lang={lang} />
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  )
}
