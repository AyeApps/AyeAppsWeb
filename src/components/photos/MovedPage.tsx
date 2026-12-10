'use client'

import { useEffect } from 'react'

/**
 * Página de una dirección vieja. El sitio es estático, así que la redirección la hace el navegador,
 * conservando el ancla (p. ej. #soporte). Sin JavaScript queda el enlace.
 */
export default function MovedPage({ to, lang }: { to: string; lang: 'es' | 'en' }) {
  useEffect(() => {
    window.location.replace(to + window.location.search + window.location.hash)
  }, [to])

  return (
    <main id="main" className="flex-1 flex flex-col items-center justify-center gap-4 px-4 text-center bg-[var(--surface)] text-[var(--foreground)]">
      <h1 className="text-2xl font-bold tracking-tight">
        {lang === 'es' ? 'Esta página cambió de dirección' : 'This page has moved'}
      </h1>
      <a href={to} className="text-[var(--accent-amber)] underline underline-offset-4">
        {lang === 'es' ? 'Ir a la página de AyeSwipe' : 'Go to the AyeSwipe page'}
      </a>
    </main>
  )
}
