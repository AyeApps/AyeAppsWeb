'use client'

import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { Loader2, Check, ChevronDown } from 'lucide-react'

export type ContactFormDict = {
  title: string
  sub: string
  name_label: string
  name_placeholder: string
  email_label: string
  email_placeholder: string
  company_label: string
  company_placeholder: string
  optional_tag: string
  type_label: string
  type_options: {
    web: string
    mobile: string
    cloud: string
    ai: string
    other: string
  }
  budget_label: string
  budget_options: {
    unknown: string
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
  }
  message_label: string
  message_placeholder: string
  submit: string
  sending: string
  success_title: string
  success_text: string
  send_another: string
  error_text: string
  unavailable_text: string
  error_required: string
  error_email: string
  error_message_short: string
  privacy_note: string
  channels_title: string
}

export interface ContactFormProps {
  dict: ContactFormDict
  lang?: string
}

type ProjectTypeKey = 'web' | 'mobile' | 'cloud' | 'ai' | 'other'
type BudgetKey = 'unknown' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export default function ContactForm({ dict, lang = 'es' }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    type: '',
    budget: 'unknown',
    message: '',
    botcheck: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [hasReturned, setHasReturned] = useState(false)
  const [errorCount, setErrorCount] = useState(0)

  const containerRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const successTitleRef = useRef<HTMLHeadingElement>(null)
  const exitTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const heightTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const rafIdRef = useRef<number | null>(null)
  const prevStatusRef = useRef(status)

  const nameInputRef = useRef<HTMLInputElement>(null)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const typeFirstRadioRef = useRef<HTMLInputElement>(null)
  const messageTextareaRef = useRef<HTMLTextAreaElement>(null)

  const apiKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
  const isUnavailable = !apiKey || apiKey.trim() === ''

  const clearHeightTransition = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current)
      rafIdRef.current = null
    }
    if (heightTimeoutRef.current !== null) {
      clearTimeout(heightTimeoutRef.current)
      heightTimeoutRef.current = null
    }
  }

  const clearHeight = () => {
    clearHeightTransition()
    if (containerRef.current) {
      containerRef.current.style.height = ''
      containerRef.current.style.overflow = ''
    }
  }

  useEffect(() => {
    return () => {
      if (exitTimeoutRef.current) {
        clearTimeout(exitTimeoutRef.current)
      }
      clearHeightTransition()
    }
  }, [])

  useEffect(() => {
    if (status === 'success') {
      successTitleRef.current?.focus({ preventScroll: true })
    }
  }, [status])

  useLayoutEffect(() => {
    if (prevStatusRef.current === status) {
      return
    }
    const prevStatus = prevStatusRef.current
    prevStatusRef.current = status

    const isTransitionBetweenFormAndSuccess =
      (prevStatus !== 'success' && status === 'success') ||
      (prevStatus === 'success' && status === 'idle')

    if (!isTransitionBetweenFormAndSuccess) {
      return
    }

    const isReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isReducedMotion) {
      if (containerRef.current) {
        containerRef.current.style.height = ''
        containerRef.current.style.overflow = ''
      }
      return
    }

    if (containerRef.current) {
      const content = containerRef.current.firstElementChild as HTMLElement | null
      const targetHeight = content ? content.scrollHeight : containerRef.current.scrollHeight

      rafIdRef.current = requestAnimationFrame(() => {
        if (containerRef.current) {
          containerRef.current.style.height = `${targetHeight}px`
        }
        rafIdRef.current = null
      })

      if (heightTimeoutRef.current !== null) {
        clearTimeout(heightTimeoutRef.current)
      }
      heightTimeoutRef.current = setTimeout(() => {
        clearHeight()
      }, 500)
    }
  }, [status])

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && e.propertyName === 'height') {
      clearHeight()
    }
  }

  const transitionToSuccess = () => {
    if (exitTimeoutRef.current) {
      clearTimeout(exitTimeoutRef.current)
      exitTimeoutRef.current = null
    }
    clearHeightTransition()
    const isReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (containerRef.current && !isReducedMotion) {
      containerRef.current.style.height = `${containerRef.current.offsetHeight}px`
      containerRef.current.style.overflow = 'hidden'
    }
    setStatus('success')
  }

  const triggerSuccessTransition = () => {
    setIsExiting(true)

    if (exitTimeoutRef.current) {
      clearTimeout(exitTimeoutRef.current)
    }
    exitTimeoutRef.current = setTimeout(() => {
      transitionToSuccess()
    }, 250)
  }

  const handleAnimationEnd = (e: React.AnimationEvent<HTMLFormElement>) => {
    if (e.animationName === 'panel-out') {
      transitionToSuccess()
    }
  }

  const validateField = (field: string, value: string) => {
    switch (field) {
      case 'name':
        return !value.trim() ? dict.error_required : ''
      case 'email':
        if (!value.trim()) return dict.error_required
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return dict.error_email
        return ''
      case 'type':
        return !value ? dict.error_required : ''
      case 'message':
        if (!value.trim()) return dict.error_required
        if (value.trim().length < 20) return dict.error_message_short
        return ''
      default:
        return ''
    }
  }

  const validateAll = (data: typeof formData) => {
    const nextErrors: Record<string, string> = {}
    const nameErr = validateField('name', data.name)
    if (nameErr) nextErrors.name = nameErr

    const emailErr = validateField('email', data.email)
    if (emailErr) nextErrors.email = emailErr

    const typeErr = validateField('type', data.type)
    if (typeErr) nextErrors.type = typeErr

    const messageErr = validateField('message', data.message)
    if (messageErr) nextErrors.message = messageErr

    return nextErrors
  }

  const handleChange = (field: 'name' | 'email' | 'company' | 'type' | 'budget' | 'message', value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (hasAttemptedSubmit) {
      const err = validateField(field, value)
      setErrors((prevErrs) => {
        const next = { ...prevErrs }
        if (err) {
          next[field] = err
        } else {
          delete next[field]
        }
        return next
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isUnavailable || status === 'sending') {
      return
    }

    setHasAttemptedSubmit(true)
    const validationErrors = validateAll(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) {
        nameInputRef.current?.focus()
      } else if (validationErrors.email) {
        emailInputRef.current?.focus()
      } else if (validationErrors.type) {
        typeFirstRadioRef.current?.focus()
      } else if (validationErrors.message) {
        messageTextareaRef.current?.focus()
      }
      return
    }

    // Honeypot anti-spam check
    if (formData.botcheck) {
      triggerSuccessTransition()
      return
    }

    setStatus('sending')

    try {
      const selectedTypeLabel = dict.type_options[formData.type as ProjectTypeKey] || formData.type
      const selectedBudgetLabel = dict.budget_options[formData.budget as BudgetKey] || formData.budget

      const payload = {
        access_key: apiKey,
        subject: `Nuevo contacto ayeapps.com — ${selectedTypeLabel}`,
        from_name: 'AyeApps Web',
        replyto: formData.email.trim(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        company: formData.company.trim() || undefined,
        project_type: selectedTypeLabel,
        budget: selectedBudgetLabel,
        message: formData.message.trim(),
        lang,
        botcheck: '',
      }

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await res.json().catch(() => null)
      if (res.ok && data?.success === true) {
        triggerSuccessTransition()
      } else {
        setErrorCount((prev) => prev + 1)
        setStatus('error')
      }
    } catch {
      setErrorCount((prev) => prev + 1)
      setStatus('error')
    }
  }

  const handleReset = () => {
    if (exitTimeoutRef.current) {
      clearTimeout(exitTimeoutRef.current)
      exitTimeoutRef.current = null
    }
    clearHeightTransition()
    const isReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (containerRef.current && !isReducedMotion) {
      containerRef.current.style.height = `${containerRef.current.offsetHeight}px`
      containerRef.current.style.overflow = 'hidden'
    }
    setFormData({
      name: '',
      email: '',
      company: '',
      type: '',
      budget: 'unknown',
      message: '',
      botcheck: false,
    })
    setErrors({})
    setHasAttemptedSubmit(false)
    setIsExiting(false)
    setHasReturned(true)
    setStatus('idle')
  }

  return (
    <div
      ref={containerRef}
      onTransitionEnd={handleTransitionEnd}
      className="height-morph"
    >
      {status === 'success' ? (
        <div
          role="status"
          className="panel-enter p-8 sm:p-10 rounded-xs border border-[var(--border)] bg-[var(--surface)] text-center flex flex-col items-center justify-center space-y-4"
        >
          <div className="relative">
            <span
              aria-hidden="true"
              className="success-ring absolute inset-0 rounded-xs border border-emerald-500/40"
            />
            <div className="success-badge-pop w-12 h-12 rounded-xs bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <Check className="success-check-draw w-6 h-6 text-emerald-500" />
            </div>
          </div>
          <h4
            ref={successTitleRef}
            tabIndex={-1}
            className="stagger-1 outline-none text-xl font-bold text-[var(--foreground)] tracking-tight"
          >
            {dict.success_title}
          </h4>
          <p className="stagger-2 text-sm text-[var(--muted)] max-w-md leading-relaxed">
            {dict.success_text}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="stagger-3 btn-press mt-4 px-6 py-3 rounded-xs font-semibold text-xs uppercase tracking-[0.14em] bg-[var(--foreground)] hover:bg-[var(--accent-amber)] text-[var(--foreground-inv)] hover:text-black transition-colors cursor-pointer disabled:hover:bg-[var(--foreground)] disabled:hover:text-[var(--foreground-inv)]"
          >
            {dict.send_another}
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          onAnimationEnd={handleAnimationEnd}
          noValidate
          className={`space-y-6 ${isExiting ? 'panel-exit' : hasReturned ? 'panel-enter' : ''}`}
        >
      {/* Honeypot hidden input */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-botcheck">Don&apos;t check this</label>
        <input
          type="checkbox"
          id="contact-botcheck"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          checked={formData.botcheck}
          onChange={(e) => setFormData((prev) => ({ ...prev, botcheck: e.target.checked }))}
        />
      </div>

      {/* Unavailable / Error Notification Banner */}
      {isUnavailable ? (
        <div
          role="alert"
          className="p-3.5 rounded-xs bg-[var(--danger-subtle)] border border-[var(--danger-border)] text-[var(--danger)] text-xs sm:text-sm leading-relaxed"
        >
          {dict.unavailable_text}
        </div>
      ) : status === 'error' ? (
        <div
          key={errorCount}
          role="alert"
          className="error-shake p-3.5 rounded-xs bg-[var(--danger-subtle)] border border-[var(--danger-border)] text-[var(--danger)] text-xs sm:text-sm leading-relaxed"
        >
          {dict.error_text}
        </div>
      ) : null}

      {/* Name and Email (2 columns from sm) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="text-[11px] uppercase tracking-wider font-mono text-[var(--muted)] block mb-2"
          >
            {dict.name_label}
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder={dict.name_placeholder}
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            ref={nameInputRef}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={`w-full bg-[var(--surface)] border ${
              errors.name ? 'border-[var(--danger-border)]' : 'border-[var(--border)]'
            } hover:border-[var(--border-strong)] focus:border-[var(--accent-amber)] focus:outline-none text-[var(--foreground)] placeholder:text-[var(--muted)] rounded-xs min-h-[44px] text-sm px-3.5 py-2.5 transition-colors`}
          />
          {errors.name && (
            <p id="contact-name-error" className="field-error-enter text-xs text-[var(--danger)] mt-1.5 font-mono">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="text-[11px] uppercase tracking-wider font-mono text-[var(--muted)] block mb-2"
          >
            {dict.email_label}
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            autoComplete="email"
            placeholder={dict.email_placeholder}
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            ref={emailInputRef}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={`w-full bg-[var(--surface)] border ${
              errors.email ? 'border-[var(--danger-border)]' : 'border-[var(--border)]'
            } hover:border-[var(--border-strong)] focus:border-[var(--accent-amber)] focus:outline-none text-[var(--foreground)] placeholder:text-[var(--muted)] rounded-xs min-h-[44px] text-sm px-3.5 py-2.5 transition-colors`}
          />
          {errors.email && (
            <p id="contact-email-error" className="field-error-enter text-xs text-[var(--danger)] mt-1.5 font-mono">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Company (Optional) */}
      <div>
        <label
          htmlFor="contact-company"
          className="text-[11px] uppercase tracking-wider font-mono text-[var(--muted)] mb-2 flex items-center justify-between"
        >
          <span>{dict.company_label}</span>
          <span className="text-[10px] lowercase text-[var(--muted)]">({dict.optional_tag})</span>
        </label>
        <input
          type="text"
          id="contact-company"
          name="company"
          autoComplete="organization"
          placeholder={dict.company_placeholder}
          value={formData.company}
          onChange={(e) => handleChange('company', e.target.value)}
          className="w-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] focus:border-[var(--accent-amber)] focus:outline-none text-[var(--foreground)] placeholder:text-[var(--muted)] rounded-xs min-h-[44px] text-sm px-3.5 py-2.5 transition-colors"
        />
      </div>

      {/* Project Type (Chips Radio Group) */}
      <fieldset className="space-y-2">
        <legend className="text-[11px] uppercase tracking-wider font-mono text-[var(--muted)] block mb-2">
          {dict.type_label}
        </legend>
        <div
          role="radiogroup"
          aria-invalid={!!errors.type}
          aria-describedby={errors.type ? 'contact-type-error' : undefined}
          className="flex flex-wrap gap-2.5"
        >
          {(Object.keys(dict.type_options) as ProjectTypeKey[]).map((key, index) => {
            const isSelected = formData.type === key
            return (
              <label
                key={key}
                className={`btn-press cursor-pointer inline-flex items-center justify-center px-4 py-2.5 rounded-xs border text-xs sm:text-sm font-medium transition-colors min-h-[44px] select-none ${
                  isSelected
                    ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-subtle)] text-[var(--foreground)]'
                    : errors.type
                      ? 'border-[var(--danger-border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]'
                } has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent-amber)]`}
              >
                <input
                  type="radio"
                  name="project_type"
                  value={key}
                  checked={isSelected}
                  onChange={() => handleChange('type', key)}
                  ref={index === 0 ? typeFirstRadioRef : undefined}
                  className="sr-only"
                />
                <span>{dict.type_options[key]}</span>
              </label>
            )
          })}
        </div>
        {errors.type && (
          <p id="contact-type-error" className="field-error-enter text-xs text-[var(--danger)] mt-1.5 font-mono">
            {errors.type}
          </p>
        )}
      </fieldset>

      {/* Budget (Select dropdown) */}
      <div>
        <label
          htmlFor="contact-budget"
          className="text-[11px] uppercase tracking-wider font-mono text-[var(--muted)] mb-2 flex items-center justify-between"
        >
          <span>{dict.budget_label}</span>
          <span className="text-[10px] lowercase text-[var(--muted)]">({dict.optional_tag})</span>
        </label>
        <div className="relative">
          <select
            id="contact-budget"
            name="budget"
            value={formData.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
            className="w-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] focus:border-[var(--accent-amber)] focus:outline-none text-[var(--foreground)] rounded-xs min-h-[44px] text-sm pl-3.5 pr-10 py-2.5 transition-colors appearance-none cursor-pointer"
          >
            {(Object.keys(dict.budget_options) as BudgetKey[]).map((key) => (
              <option key={key} value={key} className="bg-[var(--surface)] text-[var(--foreground)]">
                {dict.budget_options[key]}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[var(--muted)] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Message (Textarea min 20 chars) */}
      <div>
        <label
          htmlFor="contact-message"
          className="text-[11px] uppercase tracking-wider font-mono text-[var(--muted)] block mb-2"
        >
          {dict.message_label}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder={dict.message_placeholder}
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          ref={messageTextareaRef}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`w-full bg-[var(--surface)] border ${
            errors.message ? 'border-[var(--danger-border)]' : 'border-[var(--border)]'
          } hover:border-[var(--border-strong)] focus:border-[var(--accent-amber)] focus:outline-none text-[var(--foreground)] placeholder:text-[var(--muted)] rounded-xs min-h-[110px] text-sm px-3.5 py-2.5 transition-colors resize-y`}
        />
        {errors.message && (
          <p id="contact-message-error" className="field-error-enter text-xs text-[var(--danger)] mt-1.5 font-mono">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit Button & Privacy Note */}
      <div className="pt-2 flex flex-col items-start gap-3">
        <button
          type="submit"
          disabled={isUnavailable || status === 'sending'}
          className="btn-press w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xs font-semibold text-xs uppercase tracking-[0.14em] bg-[var(--foreground)] hover:bg-[var(--accent-amber)] text-[var(--foreground-inv)] hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer disabled:hover:bg-[var(--foreground)] disabled:hover:text-[var(--foreground-inv)]"
        >
          <span className="grid grid-cols-1 grid-rows-1 items-center">
            <span
              className={`col-start-1 row-start-1 justify-self-center ${
                status === 'sending' ? 'invisible' : ''
              }`}
              aria-hidden={status === 'sending' ? 'true' : undefined}
            >
              {dict.submit}
            </span>
            <span
              className={`col-start-1 row-start-1 justify-self-center inline-flex items-center gap-2 ${
                status !== 'sending' ? 'invisible' : ''
              }`}
              aria-hidden={status !== 'sending' ? 'true' : undefined}
            >
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{dict.sending}</span>
            </span>
          </span>
        </button>
        <p className="text-[11px] text-[var(--muted)]">
          {dict.privacy_note}
        </p>
      </div>
    </form>
      )}
    </div>
  )
}
