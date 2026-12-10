import { notFound } from 'next/navigation'
import { hasLocale } from '../../dictionaries'
import MovedPage from '@/components/photos/MovedPage'

interface PageProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  return {
    title: lang === 'es' ? 'Aviso de privacidad — AyeSwipe' : 'Privacy Policy — AyeSwipe',
    alternates: { canonical: `https://ayeapps.com/${lang}/swipe/privacy` },
    robots: { index: false, follow: true },
  }
}

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'en' }]
}

export default async function OldPhotosPrivacyPage({ params }: PageProps) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  return <MovedPage to={`/${lang}/swipe/privacy`} lang={lang} />
}
