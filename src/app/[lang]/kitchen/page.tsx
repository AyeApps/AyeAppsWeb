import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Nunito } from 'next/font/google'
import { Mail, MessageCircle, Plus } from 'lucide-react'
import { getDictionary, hasLocale } from '../dictionaries'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CupsDemo from '@/components/kitchen/CupsDemo'
import DownloadButton from '@/components/kitchen/DownloadButton'
import Phone from '@/components/kitchen/Phone'
import Tour from '@/components/kitchen/Tour'
import styles from '@/components/kitchen/kitchen.module.css'
import { kitchen } from '@/data/kitchen'

// La letra redonda de la app.
const nunito = Nunito({ subsets: ['latin'], weight: ['500', '600', '700', '800', '900'], variable: '--font-nunito' })

interface PageProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  const copy = kitchen[lang === 'en' ? 'en' : 'es']
  const { title, description } = copy.meta
  return {
    title,
    description,
    alternates: {
      canonical: `https://ayeapps.com/${lang}/kitchen`,
      languages: {
        es: 'https://ayeapps.com/es/kitchen',
        en: 'https://ayeapps.com/en/kitchen',
      },
    },
    openGraph: {
      title,
      description,
      url: `https://ayeapps.com/${lang}/kitchen`,
      siteName: 'AyeApps',
      locale: lang === 'en' ? 'en_US' : 'es_MX',
      type: 'website',
    },
  }
}

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'en' }]
}

export default async function KitchenPage({ params }: PageProps) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const t = kitchen[lang]
  const privacyHref = `/${lang}/kitchen/privacy`

  return (
    <>
      <Navbar dict={dict} lang={lang} />
      <main id="main" className={`${nunito.variable} ${styles.page}`}>
        <Tour t={t} lang={lang} />

        <CupsDemo t={t.cups} />

        <section className={styles.home} aria-labelledby="kitchen-home">
          <div className={`${styles.wrap} ${styles.homeGrid}`}>
            <div className={styles.duo}>
              <Phone screen="tu-negocio" alt={t.home.altBusiness} className={styles.duoBack} />
              <Phone screen="sin-internet" alt={t.home.altOffline} className={styles.duoFront} />
            </div>
            <div>
              <h2 id="kitchen-home" className={styles.h2}>{t.home.title}</h2>
              <ul className={styles.claims}>
                {t.home.claims.map((claim) => (
                  <li key={claim.title}>
                    <h3>{claim.title}</h3>
                    <p>{claim.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Soporte: esta ancla es la dirección que va en la App Store. */}
        <section id="soporte" className={styles.support} aria-labelledby="kitchen-support">
          <div className={`${styles.wrap} ${styles.supportGrid}`}>
            <div className={styles.supportIntro}>
              <h2 id="kitchen-support" className={styles.h2}>{t.support.title}</h2>
              <p className={styles.lead}>{t.support.text}</p>
              <div className={styles.contact}>
                <a href="https://wa.me/524421071561" target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
                  <MessageCircle aria-hidden="true" />
                  {t.support.whatsappLabel}
                </a>
                <a href="mailto:contact@ayeapps.com?subject=Soporte%20AyeKitchen" className={styles.mail}>
                  <Mail aria-hidden="true" />
                  {t.support.emailLabel}
                </a>
              </div>
              <p className={styles.addresses}>
                <span>+52 442 107 1561</span>
                <span>contact@ayeapps.com</span>
              </p>
              <p className={styles.supportNote}>{t.support.note}</p>
            </div>
            <div className={styles.faq}>
              <h2>{t.faq.title}</h2>
              {t.faq.items.map((item) => (
                <details key={item.q} name="kitchen-faq">
                  <summary>
                    <span>{item.q}</span>
                    <Plus aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="kitchen-closing">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/kitchen/icon.png" alt="" width={112} height={112} loading="lazy" className={styles.appIcon} />
          <h2 id="kitchen-closing" className={styles.closingTitle}>{t.closing.title}</h2>
          <DownloadButton lang={lang} label={t.hero.ctaDownload} forceBlack />
          <nav className={styles.closingLinks}>
            <Link href={privacyHref}>{t.closing.privacy}</Link>
            <a href="#soporte">{t.closing.support}</a>
          </nav>
        </section>
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  )
}
