'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PROJECTS, type Project } from '@/data/projects'
import ScrollReveal from './ScrollReveal'
import {
  Home,
  ClipboardList,
  BookOpen,
  LayoutGrid,
  BarChart3,
  ExternalLink,
  Layers,
  Smartphone,
  Monitor,
  Cpu,
  CheckSquare,
  ChevronRight,
  ChevronDown,
  Camera,
  Download,
  Server,
  Laptop,
  Sparkles,
  Wallet,
  TrendingUp,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react'
import { GithubIcon } from './Icons'

type Dict = {
  portfolio: {
    badge: string
    title: string
    sub: string
    view_case: string
    view_github: string
    view_live: string
    legacy_title: string
    legacy_sub: string
  }
}

export default function ProjectsShowcase({ dict, lang }: { dict: Dict; lang: 'es' | 'en' }) {
  // Interactive state for AyeTasks demo
  const [ayeTasksExpanded, setAyeTasksExpanded] = useState<Record<string, boolean>>({
    'node-1': true,
    'node-2': true,
  })

  // Interactive state for Fatima Resendiz CRM demo

  // Interactive state for AyeVideoDownloader demo
  const [downloaderMode, setDownloaderMode] = useState<'local' | 'cloud'>('cloud')
  const [downloaderQuality, setDownloaderQuality] = useState<'4K' | '1080p' | 'MP3'>('4K')

  const p = dict.portfolio

  const mainProjects = PROJECTS.filter((item) => !item.legacy)
  const legacyProjects = PROJECTS.filter((item) => item.legacy)

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'client': return <Monitor className="w-3.5 h-3.5" />
      case 'product': return <Layers className="w-3.5 h-3.5" />
      case 'mobile': return <Smartphone className="w-3.5 h-3.5" />
      default: return <Cpu className="w-3.5 h-3.5" />
    }
  }

  const toggleTaskNode = (id: string) => {
    setAyeTasksExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }


  const renderCard = (project: Project, idx: number) => (
        <ScrollReveal key={project.id} delay={idx * 60}>
          <div className="bracket-corners card-lift flex flex-col justify-between h-full p-6 sm:p-8 rounded-xs border border-[var(--border)] bg-[var(--surface)] relative group">
            <div>
              {/* Top Bar: Category & Year */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] rounded-xs border border-[var(--border-strong)] bg-[var(--surface-alt)] text-[var(--muted)] group-hover:text-[var(--accent-amber)] transition-colors">
                  {getCategoryIcon(project.category)}
                  {project.categoryLabel[lang]}
                </span>
                <span className="text-xs font-mono text-[var(--muted)]">
                  {project.year}
                </span>
              </div>

              {/* Title & Tagline */}
              {['fatima-resendiz', 'ayekitchen', 'aye-video-downloader'].includes(project.slug) ? (
                <Link
                  href={`/${lang}/portfolio/${project.slug}`}
                  className="inline-block group/title mb-2"
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--foreground)] group-hover/title:text-[var(--accent-amber)] transition-colors flex items-center gap-2">
                    <span>{project.title}</span>
                    <Sparkles className="w-4 h-4 text-[var(--accent-amber)] opacity-70" />
                  </h3>
                </Link>
              ) : (
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--foreground)] mb-2 group-hover:text-[var(--accent-amber)] transition-colors">
                  {project.title}
                </h3>
              )}

              <p className="text-xs sm:text-sm text-[var(--muted)] mb-5 leading-relaxed">
                {project.tagline[lang]}
              </p>

              {/* Interactive Visual Representation Mockups */}
              <div className="mb-6 p-4 rounded-xs border border-[var(--border)] bg-[var(--surface-raised)] overflow-hidden shadow-xs">
                {project.id === 'fatima-resendiz' ? (
                  <FatimaSkeleton lang={lang} />
                ) : project.id === 'ayekitchen' ? (
                  <KitchenSkeleton lang={lang} />
                ) : project.id === 'ayetasks' ? (
                  /* Interactive AyeTasks Recursive Tree Mockup */
                  <div className="space-y-2 font-mono text-[10px]">
                    <div className="flex items-center justify-between pb-1.5 border-b border-[var(--border)]">
                      <span className="text-[var(--foreground)] font-bold flex items-center gap-1.5">
                        <CheckSquare className="w-3 h-3 text-[var(--accent-amber)]" />
                        AyeTasks Tree Engine
                      </span>
                      <span className="text-[var(--accent-amber)] text-[9px]">{lang === 'es' ? '25 Niveles · O(n)' : '25 Levels · O(n)'}</span>
                    </div>

                    {/* Node Level 01 */}
                    <div className="space-y-1.5">
                      <button
                        onClick={() => toggleTaskNode('node-1')}
                        className="w-full flex items-center justify-between py-1 px-2 rounded-xs bg-[var(--surface-alt)] hover:bg-[var(--surface)] border border-[var(--border)] text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5 text-[9.5px]">
                          {ayeTasksExpanded['node-1'] ? <ChevronDown className="w-3 h-3 text-[var(--accent-amber)]" /> : <ChevronRight className="w-3 h-3" />}
                          <span className="font-semibold text-[var(--foreground)]">{lang === 'es' ? '01 / Plan Maestro de Lanzamiento' : '01 / Master Launch Plan'}</span>
                        </div>
                        <span className="text-[var(--accent-amber)] text-[8.5px] bg-[var(--accent-amber-subtle)] px-1.5 py-0.5 rounded-xs">
                          {lang === 'es' ? 'Exacto 09:00' : 'Exact 09:00'}
                        </span>
                      </button>

                      {/* Node Level 02 (Nested) */}
                      {ayeTasksExpanded['node-1'] && (
                        <div className="pl-4 space-y-1 border-l-2 border-[var(--accent-amber-border)] ml-2">
                          <button
                            onClick={() => toggleTaskNode('node-2')}
                            className="w-full flex items-center justify-between py-1 px-2 rounded-xs bg-[var(--surface)] border border-[var(--border)] text-left text-[9px] transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-1">
                              {ayeTasksExpanded['node-2'] ? <ChevronDown className="w-2.5 h-2.5 text-[var(--accent-amber)]" /> : <ChevronRight className="w-2.5 h-2.5" />}
                              <span>↳ {lang === 'es' ? 'Arquitectura Swift MVVM' : 'Swift MVVM Architecture'}</span>
                            </div>
                            <span className="text-emerald-500 text-[8px]">{lang === 'es' ? 'Rango ISO' : 'Scoped ISO'}</span>
                          </button>

                          {/* Node Level 03 (Nested Deep) */}
                          {ayeTasksExpanded['node-2'] && (
                            <div className="pl-3 py-1 text-[8.5px] text-[var(--muted)] flex items-center justify-between bg-[var(--surface-alt)]/60 px-2 rounded-xs">
                              <span>↳ {lang === 'es' ? 'Promoción Recursiva de Hijos' : 'Recursive Children Promotion'}</span>
                              <span className="text-[var(--accent-amber)] text-[8px]">{lang === 'es' ? 'Nivel 03/25' : 'Level 03/25'}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ) : project.id === 'aye-video-downloader' ? (
                  /* Interactive AyeVideoDownloader Web Platform Mockup */
                  <div className="space-y-2.5 font-mono text-[10px]">
                    <div className="flex items-center justify-between pb-1.5 border-b border-[var(--border)]">
                      <span className="text-[var(--foreground)] font-bold flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5 text-[var(--accent-amber)] animate-pulse" />
                        AyeVideoDownloader
                      </span>
                      <span className="text-[var(--accent-amber)] text-[9px]">Web Platform · FastAPI + FFmpeg</span>
                    </div>

                    {/* Mode Switcher: Web Platform vs Native Apps Coming Soon */}
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xs bg-[var(--surface-alt)] border border-[var(--border)]">
                      <button
                        onClick={() => setDownloaderMode('cloud')}
                        className={`flex items-center justify-center gap-1.5 py-1 text-[9px] rounded-xs transition-all cursor-pointer ${
                          downloaderMode === 'cloud'
                            ? 'bg-[var(--surface)] text-[var(--foreground)] font-bold border border-[var(--accent-amber-border)] shadow-xs'
                            : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                        }`}
                      >
                        <Server className="w-3 h-3 text-emerald-500" />
                        {lang === 'es' ? 'Plataforma Web (Activa)' : 'Web Platform (Live)'}
                      </button>
                      <button
                        onClick={() => setDownloaderMode('local')}
                        className={`flex items-center justify-center gap-1.5 py-1 text-[9px] rounded-xs transition-all cursor-pointer ${
                          downloaderMode === 'local'
                            ? 'bg-[var(--surface)] text-[var(--foreground)] font-bold border border-[var(--accent-amber-border)] shadow-xs'
                            : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                        }`}
                      >
                        <Laptop className="w-3 h-3 text-[var(--accent-amber)]" />
                        {lang === 'es' ? 'App Mac & Móvil (Coming Soon)' : 'Mac & Mobile (Coming Soon)'}
                      </button>
                    </div>

                    {/* Quality Selector & Telemetry */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-1">
                        {(['4K', '1080p', 'MP3'] as const).map((q) => (
                          <button
                            key={q}
                            onClick={() => setDownloaderQuality(q)}
                            className={`px-2 py-0.5 text-[8.5px] rounded-xs border transition-all cursor-pointer ${
                              downloaderQuality === q
                                ? 'border-[var(--accent-amber)] bg-[var(--accent-amber-subtle)] text-[var(--foreground)] font-bold'
                                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]'
                            }`}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                      <div className="text-[8.5px] font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        {downloaderMode === 'cloud' ? (
                          <span className="text-emerald-500">
                            {lang === 'es' ? 'Motor Cloud · 100% Sin Anuncios' : 'Cloud Engine · 100% Ad-Free'}
                          </span>
                        ) : (
                          <span className="text-[var(--accent-amber)]">
                            {lang === 'es' ? 'En Reingeniería · Coming Soon' : 'In Re-engineering · Coming Soon'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ) : project.id === 'ayefinance' ? (
                  /* AyeFinance Multi-Account Ledger & Cash Flow Mockup */
                  <div className="space-y-2 font-mono text-[10px]">
                    <div className="flex items-center justify-between pb-1.5 border-b border-[var(--border)]">
                      <span className="text-[var(--foreground)] font-bold flex items-center gap-1.5">
                        <Wallet className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                        AyeFinance Cash Flow
                      </span>
                      <span className="text-emerald-500 text-[9px] flex items-center gap-1">
                        <TrendingUp className="w-2.5 h-2.5" />
                        {lang === 'es' ? 'Proyección 30 Días' : '30-Day Forecast'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-[8.5px]">
                      <div className="p-2 rounded-xs border border-[var(--border)] bg-[var(--surface-alt)]">
                        <span className="text-[var(--muted)] block text-[8px] uppercase">{lang === 'es' ? 'Nómina · BBVA' : 'Checking · BBVA'}</span>
                        <span className="text-[var(--foreground)] font-bold">$42,850.00 MXN</span>
                      </div>
                      <div className="p-2 rounded-xs border border-[var(--border)] bg-[var(--surface-alt)]">
                        <span className="text-[var(--muted)] block text-[8px] uppercase">{lang === 'es' ? 'Ahorro · Nu (15%)' : 'Savings · Nu (15%)'}</span>
                        <span className="text-[var(--accent-amber)] font-bold">$128,400.00 MXN</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-1 text-[8px] text-[var(--muted)] border-t border-[var(--border)]/60">
                      <span>{lang === 'es' ? 'FastAPI + Beanie ODM' : 'FastAPI + Beanie ODM'}</span>
                      <span className="text-emerald-500 font-semibold">{lang === 'es' ? 'Flujo Neto: +$34,200' : 'Net Flow: +$34,200'}</span>
                    </div>
                  </div>
                ) : (
                  /* Standard Clean Browser / App Architecture View */
                  <div className="space-y-2 font-mono">
                    <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
                        <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
                        <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
                        <span className="ml-2 text-[10px] text-[var(--muted)]">
                          {project.liveUrl ? project.liveUrl.replace('https://', '') : `${project.slug}.ayeapps.com`}
                        </span>
                      </div>
                      <span className="text-[9px] text-[var(--accent-amber)] font-bold">
                        {lang === 'es' ? 'LISTO EN PRODUCCIÓN' : 'PRODUCTION READY'}
                      </span>
                    </div>
                    <div className="py-1 px-1 text-[11px] text-[var(--foreground)] opacity-90 flex items-center justify-between">
                      <span>{project.role[lang]}</span>
                      <span className="text-[var(--muted)] text-[10px]">{project.year}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Highlights List */}
              <ul className="space-y-1.5 mb-6 text-xs text-[var(--muted)]">
                {project.highlights[lang].slice(0, 3).map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[var(--accent-amber)] font-mono font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-[10px] font-mono rounded-xs border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions Links with Impeccable Visual Hierarchy */}
              {(() => {
                const hasCaseStudy = ['fatima-resendiz', 'ayekitchen', 'aye-video-downloader'].includes(project.slug)
                const hasRepo = Boolean(project.githubUrl)
                const hasLive = Boolean(project.liveUrl)
                const internalHref = project.internalPath ? `/${lang}${project.internalPath}` : null

                if (hasCaseStudy) {
                  return (
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-5 border-t border-[var(--border)]">
                      {/* Vibrant Eye-Catching Orange Button */}
                      <Link
                        href={`/${lang}/portfolio/${project.slug}`}
                        className="btn-press inline-flex items-center justify-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.14em] font-bold bg-[var(--accent-amber)] hover:bg-[var(--accent-amber-hover)] text-black rounded-xs shadow-xs hover:shadow-sm transition-all flex-1"
                      >
                        <Sparkles className="w-3.5 h-3.5 fill-black/20" />
                        <span>{p.view_case}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {/* Companion Secondary Button (Repo or Live) */}
                      {hasRepo && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-press inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-[0.12em] font-semibold border border-[var(--border-strong)] hover:border-[var(--foreground)] bg-[var(--surface-alt)] hover:bg-[var(--surface)] text-[var(--foreground)] rounded-xs transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5 text-[var(--muted)]" />
                          <span>{p.view_github}</span>
                        </a>
                      )}

                      {internalHref && (
                        <Link
                          href={internalHref}
                          className="btn-press inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-[0.12em] font-semibold border border-[var(--border-strong)] hover:border-[var(--foreground)] bg-[var(--surface-alt)] hover:bg-[var(--surface)] text-[var(--foreground)] rounded-xs transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                          <span>{p.view_live}</span>
                        </Link>
                      )}

                      {hasLive && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-press inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-[0.12em] font-semibold border border-[var(--border-strong)] hover:border-[var(--foreground)] bg-[var(--surface-alt)] hover:bg-[var(--surface)] text-[var(--foreground)] rounded-xs transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                          <span>{p.view_live}</span>
                        </a>
                      )}
                    </div>
                  )
                }

                if (hasRepo) {
                  return (
                    <div className="flex items-center justify-center pt-5 border-t border-[var(--border)]">
                      {/* Centered button with subtle presence */}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--surface-alt)] hover:bg-[var(--surface)] rounded-xs transition-all mx-auto group/btn"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-[var(--muted)] group-hover/btn:text-[var(--accent-amber)] transition-colors" />
                        <span>{p.view_github}</span>
                        <ArrowUpRight className="w-3 h-3 text-[var(--muted)] group-hover/btn:text-[var(--accent-amber)] transition-colors" />
                      </a>
                    </div>
                  )
                }

                if (hasLive) {
                  return (
                    <div className="flex items-center justify-center pt-5 border-t border-[var(--border)]">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--surface-alt)] hover:bg-[var(--surface)] rounded-xs transition-all mx-auto"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                        <span>{p.view_live}</span>
                      </a>
                    </div>
                  )
                }

                // Proprietary enterprise without public links
                return (
                  <div className="flex items-center justify-center pt-5 border-t border-[var(--border)]">
                    <span className="inline-flex items-center justify-center gap-2 px-4 py-2 text-[11px] font-mono text-[var(--muted)] border border-[var(--border)]/70 bg-[var(--surface-alt)]/60 rounded-xs mx-auto">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      <span>{lang === 'es' ? 'Código Empresarial Privado' : 'Private Enterprise Codebase'}</span>
                    </span>
                  </div>
                )
              })()}
            </div>
          </div>
        </ScrollReveal>
  )

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="py-24 px-4 sm:px-6 bg-[var(--surface-raised)] border-y border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="geo-badge text-xs font-medium tracking-[0.18em] uppercase text-[var(--muted)] mb-4">
                {p.badge}
              </p>
              <h2
                id="portfolio-heading"
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--foreground)] tracking-tight"
                style={{ textWrap: 'balance' } as React.CSSProperties}
              >
                {p.title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--muted)] max-w-[420px]">
              {p.sub}
            </p>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mainProjects.map((project, idx) => renderCard(project, idx))}
        </div>

        {/* Legacy (collapsed by default) */}
        {legacyProjects.length > 0 && (
          <details className="group/legacy mt-12 border-t border-[var(--border)] pt-6">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-xs px-2 py-3 hover:bg-[var(--surface-alt)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-amber)]">
              <span className="flex flex-col gap-1">
                <span className="text-xl sm:text-2xl font-bold text-[var(--foreground)] tracking-tight">
                  {p.legacy_title}
                </span>
                <span className="text-xs sm:text-sm text-[var(--muted)]">{p.legacy_sub}</span>
              </span>
              <ChevronDown className="w-5 h-5 shrink-0 text-[var(--muted)] transition-transform duration-200 group-open/legacy:rotate-180" />
            </summary>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {legacyProjects.map((project, idx) => renderCard(project, idx))}
            </div>
          </details>
        )}
      </div>
    </section>
  )
}


/* ─── Ilustraciones de esqueleto (mismo lenguaje para Fátima y AyeKitchen) ─── */

function BrowserFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_18px_40px_-24px_var(--accent-amber-glow)] transition-transform duration-500 ease-out group-hover:-translate-y-1"
    >
      <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
        </div>
        <div className="flex h-5 flex-1 items-center justify-center rounded-md bg-[var(--surface)] px-2 font-mono text-[9px] text-[var(--muted)]">
          {label}
        </div>
      </div>
      <div className="h-[268px] sm:h-[300px]">{children}</div>
    </div>
  )
}

function Bar({ className = '' }: { className?: string }) {
  return <span className={`block rounded-full bg-[var(--surface-alt)] ${className}`} />
}

function FatimaSkeleton({ lang }: { lang: 'es' | 'en' }) {
  return (
    <>
      <span className="sr-only">
        {lang === 'es'
          ? 'Ilustración del sitio de Fátima Reséndiz: portada, galería y panel de administración.'
          : "Illustration of Fátima Reséndiz's site: hero, gallery and admin panel."}
      </span>
      <BrowserFrame label="fatimaresendiz.com">
        <div className="flex h-full flex-col gap-3 p-4">
          {/* Navegación */}
          <div className="flex items-center justify-between">
            <span className="h-3 w-16 rounded-full bg-[var(--foreground)] opacity-80" />
            <div className="hidden items-center gap-2 sm:flex">
              <Bar className="h-1.5 w-8" />
              <Bar className="h-1.5 w-8" />
              <Bar className="h-1.5 w-8" />
            </div>
            <span className="h-4 w-12 rounded-full bg-[var(--accent-amber)]" />
          </div>
          {/* Portada */}
          <div className="relative flex h-[38%] items-end overflow-hidden rounded-md bg-[var(--surface-alt)] p-3">
            <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-[var(--accent-amber-subtle)]" />
            <div className="absolute right-10 top-6 h-12 w-12 rounded-full border border-[var(--border-strong)]" />
            <div className="relative space-y-1.5">
              <span className="block h-2.5 w-28 rounded-full bg-[var(--foreground)] opacity-70" />
              <span className="block h-2.5 w-20 rounded-full bg-[var(--foreground)] opacity-40" />
            </div>
          </div>
          {/* Galería tipo mosaico */}
          <div className="grid flex-1 grid-cols-4 gap-2">
            <span className="rounded-md bg-[var(--surface-alt)]" />
            <span className="mt-4 rounded-md bg-[var(--accent-amber-subtle)]" />
            <span className="rounded-md bg-[var(--surface-alt)]" />
            <span className="mt-2 rounded-md bg-[var(--surface-alt)]" />
          </div>
          {/* Panel de admin */}
          <div className="flex items-center justify-between rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-subtle)] px-3 py-2">
            <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[var(--accent-amber)]">
              {lang === 'es' ? 'Panel de admin' : 'Admin panel'}
            </span>
            <div className="flex gap-1.5">
              <Bar className="h-1.5 w-6 !bg-[var(--surface-raised)]" />
              <Bar className="h-1.5 w-10 !bg-[var(--surface-raised)]" />
              <Bar className="h-1.5 w-4 !bg-[var(--surface-raised)]" />
            </div>
          </div>
        </div>
      </BrowserFrame>
    </>
  )
}

function KitchenSkeleton({ lang }: { lang: 'es' | 'en' }) {
  const nav = [
    { Icon: Home, active: false },
    { Icon: ClipboardList, active: false },
    { Icon: BookOpen, active: true },
    { Icon: LayoutGrid, active: false },
    { Icon: BarChart3, active: false },
  ]
  return (
    <>
      <span className="sr-only">
        {lang === 'es'
          ? 'Ilustración de AyeKitchen: una receta que cuesta $257.70 y con precio sugerido de $566.94.'
          : 'Illustration of AyeKitchen: a recipe that costs $257.70 with a suggested price of $566.94.'}
      </span>
      <BrowserFrame label="AyeKitchen">
        <div className="flex h-full font-business">
          {/* Barra lateral de la app */}
          <div className="flex w-11 flex-col items-center gap-2 border-r border-[var(--border)] bg-[var(--surface-alt)] py-3">
            <span className="mb-2 h-6 w-6 rounded-lg bg-[var(--accent-amber)]" />
            {nav.map(({ Icon, active }, i) => (
              <span
                key={i}
                className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                  active ? 'bg-[var(--accent-amber-subtle)] text-[var(--accent-amber)]' : 'text-[var(--muted)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
            ))}
          </div>
          {/* Receta */}
          <div className="flex flex-1 flex-col gap-3 p-4">
            <div>
              <p className="text-sm font-extrabold tracking-tight text-[var(--foreground)]">
                {lang === 'es' ? 'Pastel de chocolate' : 'Chocolate cake'}
              </p>
              <Bar className="mt-1.5 h-1.5 w-24" />
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-xl bg-[var(--accent-amber-subtle)] p-3">
              <div>
                <p className="text-[9px] font-semibold text-[var(--muted)]">{lang === 'es' ? 'Te cuesta' : 'It costs you'}</p>
                <p className="text-lg font-extrabold leading-tight text-[var(--foreground)]">$257.70</p>
              </div>
              <div>
                <p className="text-[9px] font-semibold text-[var(--muted)]">{lang === 'es' ? 'Te sugerimos cobrar' : 'We suggest charging'}</p>
                <p className="text-lg font-extrabold leading-tight text-[var(--accent-amber)]">$566.94</p>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              {['w-20', 'w-14', 'w-24', 'w-16'].map((w, i) => (
                <div key={i} className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-2.5 py-2">
                  <span className="h-4 w-4 shrink-0 rounded-md bg-[var(--accent-amber-subtle)]" />
                  <Bar className={`h-1.5 ${w}`} />
                  <Bar className="ml-auto h-1.5 w-8" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </BrowserFrame>
    </>
  )
}
