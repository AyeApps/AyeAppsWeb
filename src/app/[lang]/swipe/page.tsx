import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Nunito } from 'next/font/google'
import { ArrowRight, Heart, Mail, Plus, Undo2, X } from 'lucide-react'
import { getDictionary, hasLocale } from '../dictionaries'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AppScreen from '@/components/photos/AppScreen'
import PhotoArt from '@/components/photos/PhotoArt'
import StoreButton from '@/components/photos/StoreButton'
import SwipeHero from '@/components/photos/SwipeHero'
import styles from '@/components/photos/photos.module.css'
import { photos, supportEmail, supportHref } from '@/data/photos'

// La letra redonda de la app.
const nunito = Nunito({ subsets: ['latin'], weight: ['500', '600', '700', '800', '900'], variable: '--font-nunito' })

interface PageProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  const { title, description } = photos[lang === 'en' ? 'en' : 'es'].meta
  return {
    title,
    description,
    alternates: {
      canonical: `https://ayeapps.com/${lang}/swipe`,
      languages: {
        es: 'https://ayeapps.com/es/swipe',
        en: 'https://ayeapps.com/en/swipe',
      },
    },
    openGraph: {
      title,
      description,
      url: `https://ayeapps.com/${lang}/swipe`,
      siteName: 'AyeApps',
      locale: lang === 'en' ? 'en_US' : 'es_MX',
      type: 'website',
    },
  }
}

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'en' }]
}

export default async function SwipePage({ params }: PageProps) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const t = photos[lang]
  const privacyHref = `/${lang}/swipe/privacy`
  const [swipe, review, remove] = t.how.steps

  return (
    <>
      <Navbar dict={dict} lang={lang} />
      <main id="main" className={`${nunito.variable} ${styles.page}`}>
        <SwipeHero t={t} lang={lang} />

        {/* Cómo funciona: las pantallas entran deslizadas, una vez por cada lado. */}
        <section id="como" aria-labelledby="photos-how" className={styles.how}>
          <h2 id="photos-how" className={styles.h2}>{t.how.title}</h2>
          <ol className={styles.steps}>
            <li className={`${styles.step} ${styles.stepRight}`}>
              <div className={styles.stepText}>
                <h3>{swipe.title}</h3>
                <p>{swipe.text}</p>
                <p className={styles.legend} aria-hidden="true">
                  <span className={styles.legendDrop}><X strokeWidth={3.5} />{t.deck.drop}</span>
                  <span className={styles.legendKeep}>{t.deck.keep}<Heart fill="currentColor" /></span>
                </p>
              </div>
              <div className={styles.stepShots}>
                <AppScreen screen="revisar" t={t} className={styles.shotPhone} />
              </div>
            </li>
            <li className={`${styles.step} ${styles.stepLeft}`}>
              <div className={styles.stepText}>
                <h3>{review.title}</h3>
                <p>{review.text}</p>
              </div>
              <div className={styles.stepShots}>
                <AppScreen screen="porBorrar" t={t} className={styles.shotPhone} />
              </div>
            </li>
            <li className={`${styles.step} ${styles.stepRight}`}>
              <div className={styles.stepText}>
                <h3>{remove.title}</h3>
                <p>{remove.text}</p>
              </div>
              <div className={`${styles.stepShots} ${styles.pair}`}>
                <AppScreen screen="liberado" t={t} className={styles.shotPhone} />
                <AppScreen screen="estadisticas" t={t} className={styles.shotPhone} />
              </div>
            </li>
          </ol>
        </section>

        {/* Nada se borra sin querer: el camino hasta borrar, con su salida en cada parada. */}
        <section aria-labelledby="photos-safety" className={styles.safety}>
          <div className={styles.wrap}>
            <h2 id="photos-safety" className={styles.h2}>{t.safety.title}</h2>
            <p className={styles.lead}>{t.safety.sub}</p>
            <ol className={styles.rail}>
              {t.safety.stops.map((stop) => (
                <li key={stop.when} className={styles.stop}>
                  <h3>{stop.when}</h3>
                  <p>{stop.what}</p>
                  <span className={styles.wayBack}>
                    <Undo2 aria-hidden="true" />
                    {stop.back}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Todo se queda en el teléfono: lo que no hay se va a la izquierda; las fotos y videos, a la derecha. */}
        <section aria-labelledby="photos-private" className={styles.private}>
          <div className={`${styles.wrap} ${styles.privateGrid}`}>
            <div className={styles.privateText}>
              <h2 id="photos-private" className={styles.h2}>{t.privacy.title}</h2>
              <p className={styles.lead}>{t.privacy.sub}</p>
              <Link href={privacyHref} className={styles.textLink}>
                {t.privacy.link}
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.sorted}>
              <ul className={styles.gone}>
                {t.privacy.gone.map((item) => (
                  <li key={item}>
                    <s>{item}</s>
                    <span className={`${styles.stamp} ${styles.stampDrop} ${styles.stampStatic}`}>
                      <X strokeWidth={3.5} aria-hidden="true" />
                      {t.privacy.goneStamp}
                    </span>
                  </li>
                ))}
              </ul>
              <div className={styles.stays}>
                <div className={styles.fan} aria-hidden="true">
                  <PhotoArt art="coche" />
                  <PhotoArt art="pastel" />
                  <PhotoArt art="perro" />
                </div>
                <span className={`${styles.stamp} ${styles.stampKeep} ${styles.stampStatic}`}>
                  <Heart fill="currentColor" aria-hidden="true" />
                  {t.deck.keep}
                </span>
                <h3>{t.privacy.stays}</h3>
                <p>{t.privacy.staysText}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Soporte: esta ancla es la dirección que va en la App Store. */}
        <section id="soporte" aria-labelledby="photos-support" className={styles.support}>
          <div className={`${styles.wrap} ${styles.supportGrid}`}>
            <div className={styles.supportIntro}>
              <h2 id="photos-support" className={styles.h2}>{t.support.title}</h2>
              <p className={styles.lead}>{t.support.sub}</p>
              <a href={supportHref} className={styles.mailButton}>
                <Mail aria-hidden="true" />
                {t.support.cta}
              </a>
              <p className={styles.mailAddress}>{supportEmail}</p>
              <p className={styles.supportNote}>{t.support.note}</p>
            </div>
            <div className={styles.faq} role="group" aria-label={t.support.faqLabel}>
              {t.support.faq.map((item) => (
                <details key={item.q} name="photos-faq">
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

        {/* Cierre */}
        <section aria-labelledby="photos-closing" className={styles.closing}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/icon.png" alt="" width={112} height={112} className={styles.appIcon} />
          <h2 id="photos-closing" className={styles.closingTitle}>{t.closing.title}</h2>
          <p className={styles.closingSub}>{t.closing.sub}</p>
          <StoreButton t={t} />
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
