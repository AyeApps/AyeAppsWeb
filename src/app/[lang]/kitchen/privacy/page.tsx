import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getDictionary, hasLocale } from '../../dictionaries'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { KITCHEN_PRIVACY, type PrivacyPart } from '@/data/kitchenPrivacy'

interface PageProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  const isEs = lang === 'es'

  const title = isEs ? 'Aviso de privacidad — AyeKitchen' : 'Privacy Policy — AyeKitchen'
  const description = isEs
    ? 'Qué datos usa la app AyeKitchen, para qué, y cómo puedes verlos o borrarlos.'
    : 'What data the AyeKitchen app uses, why, and how you can view or delete it.'

  return {
    title,
    description,
    alternates: {
      canonical: `https://ayeapps.com/${lang}/kitchen/privacy`,
      languages: {
        es: 'https://ayeapps.com/es/kitchen/privacy',
        en: 'https://ayeapps.com/en/kitchen/privacy',
      },
    },
    openGraph: {
      title,
      description,
      url: `https://ayeapps.com/${lang}/kitchen/privacy`,
      siteName: 'AyeApps',
      locale: isEs ? 'es_MX' : 'en_US',
      type: 'website',
    },
  }
}

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'en' }]
}

function Parts({ parts }: { parts: PrivacyPart[] }) {
  return (
    <>
      {parts.map((part, i) =>
        part.bold ? (
          <strong key={i} className="font-semibold text-[var(--foreground)]">
            {part.text}
          </strong>
        ) : (
          <span key={i}>{part.text}</span>
        )
      )}
    </>
  )
}

export default async function KitchenPrivacyPage({ params }: PageProps) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const doc = KITCHEN_PRIVACY[lang]
  const isEs = lang === 'es'

  return (
    <>
      <Navbar dict={dict} lang={lang} />
      <main id="main" className="bg-[var(--surface)] text-[var(--foreground)]">
        <article className="font-business max-w-3xl mx-auto px-4 sm:px-6 pt-28 pb-20">
          <Link
            href={`/${lang}/kitchen`}
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--accent-amber)] transition-colors mb-8 group w-fit"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>{isEs ? 'Volver a AyeKitchen' : 'Back to AyeKitchen'}</span>
          </Link>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight text-[var(--foreground)] mb-3">
            {doc.title}
          </h1>
          <p className="text-sm text-[var(--muted)] mb-12">{doc.updated}</p>

          {doc.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-xl sm:text-2xl font-semibold text-[var(--foreground)] mb-4">
                {section.heading}
              </h2>
              {section.blocks.map((block, i) =>
                block.type === 'p' ? (
                  <p key={i} className="text-base leading-relaxed text-[var(--muted)] mb-4">
                    <Parts parts={block.parts} />
                  </p>
                ) : (
                  <ul
                    key={i}
                    className="list-disc pl-6 space-y-2 text-base leading-relaxed text-[var(--muted)] mb-4 marker:text-[var(--accent-amber)]"
                  >
                    {block.items.map((item, j) => (
                      <li key={j}>
                        <Parts parts={item} />
                      </li>
                    ))}
                  </ul>
                )
              )}
            </section>
          ))}

          <p className="mt-12 pt-6 border-t border-[var(--border)] text-sm text-[var(--muted)]">
            {isEs ? '¿Dudas sobre tu privacidad? Escríbenos a ' : 'Questions about your privacy? Write to us at '}
            <a
              href="mailto:contact@ayeapps.com"
              className="text-[var(--accent-amber)] hover:underline"
            >
              contact@ayeapps.com
            </a>
            .
          </p>
        </article>
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  )
}
