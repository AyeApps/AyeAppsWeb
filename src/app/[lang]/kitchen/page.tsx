import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Calculator, Camera, ClipboardList, Cloud, LifeBuoy, Mail, MessageCircle, Package, Smartphone, Wallet, WifiOff } from 'lucide-react'
import { getDictionary, hasLocale } from '../dictionaries'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'
import FoodPattern from '@/components/kitchen/FoodPattern'
import { appStoreUrl, kitchen, type KitchenIcon } from '@/data/kitchen'

interface PageProps {
  params: Promise<{ lang: string }>
}

const icons: Record<KitchenIcon, typeof Calculator> = {
  calculator: Calculator,
  clipboard: ClipboardList,
  wallet: Wallet,
  package: Package,
  wifi: WifiOff,
  cloud: Cloud,
  camera: Camera,
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)]'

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

function DownloadButton({ soon, download }: { soon: string; download: string }) {
  if (appStoreUrl === null) {
    // Aún no hay ficha: un aviso de estado, no un botón desactivado.
    return (
      <p className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[var(--accent-amber-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)]">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-amber)] opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-amber)]" />
        </span>
        <Smartphone className="h-4 w-4 text-[var(--accent-amber)]" aria-hidden="true" />
        {soon}
      </p>
    )
  }
  return (
    <a
      href={appStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-8 py-4 text-base font-semibold text-[var(--foreground-inv)] transition-colors hover:bg-[var(--accent-amber)] hover:text-black sm:w-auto ${focusRing}`}
    >
      <Smartphone className="h-5 w-5" aria-hidden="true" />
      {download}
    </a>
  )
}

export default async function KitchenPage({ params }: PageProps) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang)
  const t = kitchen[lang === 'en' ? 'en' : 'es']

  return (
    <>
      <Navbar dict={dict} lang={lang} />
      <main id="main" className="font-business bg-[var(--surface)] text-[var(--foreground)]">
        {/* Hero */}
        <section
          aria-labelledby="kitchen-hero"
          className="relative flex min-h-screen min-h-[100dvh] flex-col justify-center overflow-hidden px-4 pt-20 pb-10 sm:px-6 sm:pt-24 sm:pb-12"
        >
          <FoodPattern />
          <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <h1
                id="kitchen-hero"
                className="mb-5 text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:mb-6 sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' } as React.CSSProperties}
              >
                {t.hero.title}
              </h1>
              <p className="mb-8 max-w-xl text-[1.0625rem] leading-relaxed text-[var(--muted)] sm:text-lg">{t.hero.sub}</p>
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                {appStoreUrl === null ? (
                  <>
                    <a
                      href="#funciones"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-8 py-4 text-base font-semibold text-[var(--foreground-inv)] transition-colors hover:bg-[var(--accent-amber)] hover:text-black sm:w-auto ${focusRing}`}
                    >
                      {t.hero.secondary}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <DownloadButton soon={t.hero.ctaSoon} download={t.hero.ctaDownload} />
                  </>
                ) : (
                  <>
                    <DownloadButton soon={t.hero.ctaSoon} download={t.hero.ctaDownload} />
                    <a
                      href="#funciones"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-raised)] px-8 py-4 text-base font-medium transition-colors hover:border-[var(--accent-amber-border)] hover:bg-[var(--surface-alt)] sm:w-auto ${focusRing}`}
                    >
                      {t.hero.secondary}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={120}
              className="relative mx-auto mt-4 w-[66%] max-w-[17rem] translate-x-[18%] sm:max-w-[19rem] lg:mt-0 lg:w-full lg:max-w-[21rem] lg:translate-x-[18%]"
            >
              {/* Inicio, detrás e inclinado */}
              <img
                src="/kitchen/phone-inicio.webp"
                alt={t.phone.altBack}
                width={760}
                height={1551}
                loading="lazy"
                decoding="async"
                className="absolute -left-[42%] top-[9%] block h-auto w-[86%] -rotate-[9deg] drop-shadow-xl"
              />
              {/* Detalle de receta, al frente */}
              <img
                src="/kitchen/phone-receta.webp"
                alt={t.phone.alt}
                width={760}
                height={1551}
                fetchPriority="high"
                decoding="async"
                className="relative block h-auto w-full drop-shadow-2xl"
              />
            </ScrollReveal>
          </div>
        </section>

        {/* Funciones */}
        <section
          id="funciones"
          aria-labelledby="kitchen-features"
          className="scroll-mt-24 border-y border-[var(--border)] bg-[var(--surface-alt)] px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <ScrollReveal>
              <h2
                id="kitchen-features"
                className="mb-12 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl"
                style={{ textWrap: 'balance' } as React.CSSProperties}
              >
                {t.features.title}
              </h2>
            </ScrollReveal>
            <div className="grid gap-6 sm:grid-cols-2">
              {t.features.items.map((item, i) => {
                const Icon = icons[item.icon]
                return (
                  <ScrollReveal key={item.title} delay={i * 80}>
                    <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-7">
                      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-amber-subtle)]">
                        <Icon className="h-6 w-6 text-[var(--accent-amber)]" aria-hidden="true" />
                      </span>
                      <h3 className="mb-4 text-xl font-bold">{item.title}</h3>
                      <ul className="list-disc space-y-2 pl-5 leading-relaxed text-[var(--muted)] marker:text-[var(--accent-amber)]">
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </article>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Hecha para la cocina */}
        <section aria-labelledby="kitchen-strip" className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal>
              <h2 id="kitchen-strip" className="mb-10 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t.strip.title}
              </h2>
            </ScrollReveal>
            <div className="grid gap-6 md:grid-cols-3">
              {t.strip.items.map((item, i) => {
                const Icon = icons[item.icon]
                return (
                  <ScrollReveal key={item.title} delay={i * 80}>
                    <div className="flex h-full items-start gap-4 rounded-2xl bg-[var(--accent-amber-subtle)] p-6">
                      <Icon className="mt-1 h-6 w-6 shrink-0 text-[var(--accent-amber)]" aria-hidden="true" />
                      <div>
                        <h3 className="mb-1 text-lg font-bold">{item.title}</h3>
                        <p className="leading-relaxed text-[var(--muted)]">{item.text}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Soporte + FAQ */}
        <section
          id="soporte"
          aria-labelledby="kitchen-support"
          className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--surface-alt)] px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <ScrollReveal>
              <div className="mb-16 rounded-2xl border border-[var(--accent-amber-border)] bg-[var(--surface-raised)] p-6 sm:p-10">
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-amber-subtle)] text-[var(--accent-amber)]">
                  <LifeBuoy className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 id="kitchen-support" className="mb-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t.support.title}
                </h2>
                <p className="mb-8 leading-relaxed text-[var(--muted)]">{t.support.text}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href="mailto:contact@ayeapps.com?subject=Soporte%20AyeKitchen"
                    className={`flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent-amber-border)] ${focusRing}`}
                  >
                    <Mail className="h-5 w-5 shrink-0 text-[var(--accent-amber)]" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm text-[var(--muted)]">{t.support.emailLabel}</span>
                      <span className="block truncate font-semibold">contact@ayeapps.com</span>
                    </span>
                  </a>
                  <a
                    href="https://wa.me/524421071561"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent-amber-border)] ${focusRing}`}
                  >
                    <MessageCircle className="h-5 w-5 shrink-0 text-[var(--accent-amber)]" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-sm text-[var(--muted)]">{t.support.whatsappLabel}</span>
                      <span className="block truncate font-semibold">+52 442 107 1561</span>
                    </span>
                  </a>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">{t.support.note}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <h2 id="kitchen-faq" className="mb-10 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t.faq.title}
              </h2>
            </ScrollReveal>
            <div className="space-y-3">
              {t.faq.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] px-6 py-4"
                >
                  <summary
                    className={`cursor-pointer list-none rounded-lg text-lg font-semibold ${focusRing}`}
                  >
                    {item.q}
                  </summary>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section aria-labelledby="kitchen-closing" className="px-4 py-16 text-center sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <ScrollReveal>
              <h2
                id="kitchen-closing"
                className="mb-8 text-3xl font-extrabold tracking-tight sm:text-4xl"
                style={{ textWrap: 'balance' } as React.CSSProperties}
              >
                {t.closing.title}
              </h2>
              <div className="mb-8 flex justify-center">
                <DownloadButton soon={t.hero.ctaSoon} download={t.hero.ctaDownload} />
              </div>
              <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
                <Link
                  href={`/${lang}/kitchen/privacy`}
                  className={`rounded underline underline-offset-4 hover:text-[var(--foreground)] ${focusRing}`}
                >
                  {t.closing.privacy}
                </Link>
                <a
                  href="#soporte"
                  className={`rounded underline underline-offset-4 hover:text-[var(--foreground)] ${focusRing}`}
                >
                  {t.closing.support}
                </a>
              </nav>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  )
}
